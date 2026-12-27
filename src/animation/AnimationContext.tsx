import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from 'react';
import type { AnimPhase, AnimSpeed, EngineMutableState } from './types';

const INTRO_SESSION_KEY = 'meldi-portfolio-intro-seen-v1';

interface AnimationContextValue {
  phase: AnimPhase;
  reducedMotion: boolean;
  speed: AnimSpeed;
  touring: boolean;
  barVisible: boolean;
  builtCount: number;
  totalCount: number;
  engineRef: MutableRefObject<EngineMutableState>;
  skipAnimation: () => void;
  replayAnimation: () => void;
  toggleSpeed: () => void;
  toggleTour: () => void;
  stopTour: () => void;
  closeBar: () => void;
}

const AnimationContext = createContext<AnimationContextValue | null>(null);

function detectReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function hasSeenIntro(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function markIntroSeen(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
  } catch {
    // ignore storage errors in private mode
  }
}

function getAllLayerElements(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>('[data-layer]'));
}

export function AnimationProvider({ children }: { children: ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState<boolean>(detectReducedMotion);
  const [phase, setPhase] = useState<AnimPhase>(() => {
    if (detectReducedMotion()) return 'reduced';
    return hasSeenIntro() ? 'active' : 'intro-burst';
  });
  const [speed, setSpeed] = useState<AnimSpeed>(1);
  const [touring, setTouring] = useState(false);
  const [barVisible, setBarVisible] = useState(() => !detectReducedMotion());
  const [builtCount, setBuiltCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const builtSetRef = useRef<Set<string>>(new Set());
  const timersRef = useRef<number[]>([]);
  const tourRafRef = useRef<number | null>(null);
  const touringRef = useRef(false);
  const speedRef = useRef<AnimSpeed>(1);

  const engineRef = useRef<EngineMutableState>({
    phase: detectReducedMotion() ? 'reduced' : hasSeenIntro() ? 'active' : 'intro-burst',
    introStartedAt: typeof performance !== 'undefined' ? performance.now() : 0,
    introPhaseMs: 0,
    speed: 1,
    activeLayers: new Map(),
    smileyMode: false,
    smileyAnchor: null,
    pointer: { x: -999, y: -999, active: false },
    cursorCount: 14,
  });

  const clearScheduledTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  const stopTour = useCallback(() => {
    touringRef.current = false;
    setTouring(false);
    if (tourRafRef.current !== null) {
      cancelAnimationFrame(tourRafRef.current);
      tourRafRef.current = null;
    }
  }, []);

  const revealAllImmediately = useCallback(() => {
    clearScheduledTimers();
    engineRef.current.activeLayers.clear();
    const layers = getAllLayerElements();
    for (const el of layers) {
      const id = el.dataset.layer || '';
      el.dataset.layerState = 'built';
      el.style.removeProperty('--reveal-duration');
      if (id) builtSetRef.current.add(id);
    }
    setTotalCount(layers.length);
    setBuiltCount(layers.length);
  }, [clearScheduledTimers]);

  const buildLayer = useCallback((el: HTMLElement, delayMs = 0) => {
    const id = el.dataset.layer;
    if (!id) return;
    if (builtSetRef.current.has(id) || engineRef.current.activeLayers.has(id)) return;
    if (engineRef.current.phase === 'reduced' || engineRef.current.phase === 'skipped') {
      el.dataset.layerState = 'built';
      builtSetRef.current.add(id);
      setBuiltCount(builtSetRef.current.size);
      return;
    }

    const startBuild = () => {
      if (builtSetRef.current.has(id)) return;
      if (engineRef.current.phase === 'reduced' || engineRef.current.phase === 'skipped') {
        el.dataset.layerState = 'built';
        builtSetRef.current.add(id);
        setBuiltCount(builtSetRef.current.size);
        return;
      }

      // Strictly under 1s per block (720ms at 1x, 380ms at 2x)
      const durationMs = speedRef.current === 2 ? 380 : 720;
      el.style.setProperty('--reveal-duration', `${durationMs}ms`);
      el.dataset.layerState = 'building';

      engineRef.current.activeLayers.set(id, {
        id,
        el,
        startedAt: performance.now(),
        durationMs,
      });

      const doneTimer = window.setTimeout(() => {
        engineRef.current.activeLayers.delete(id);
        el.dataset.layerState = 'built';
        builtSetRef.current.add(id);
        const total = getAllLayerElements().length;
        setTotalCount(total);
        setBuiltCount(builtSetRef.current.size);
        if (builtSetRef.current.size >= total && engineRef.current.phase === 'active') {
          engineRef.current.phase = 'done';
          setPhase('done');
        }
      }, durationMs);
      timersRef.current.push(doneTimer);
    };

    if (delayMs > 0) {
      const t = window.setTimeout(startBuild, delayMs);
      timersRef.current.push(t);
    } else {
      startBuild();
    }
  }, []);

  // Listen to prefers-reduced-motion live changes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) {
        stopTour();
        engineRef.current.phase = 'reduced';
        setPhase('reduced');
        setBarVisible(false);
        revealAllImmediately();
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [revealAllImmediately, stopTour]);

  // Keep refs synced
  useEffect(() => {
    speedRef.current = speed;
    engineRef.current.speed = speed;
  }, [speed]);

  useEffect(() => {
    engineRef.current.phase = phase;
  }, [phase]);

  // Initialize layers + Intro orchestration (total intro <= 3.4s, strictly under 4s)
  useEffect(() => {
    const layers = getAllLayerElements();
    setTotalCount(layers.length);

    if (reducedMotion || phase === 'reduced' || phase === 'skipped') {
      revealAllImmediately();
      return;
    }

    if (phase === 'intro-burst') {
      clearScheduledTimers();
      builtSetRef.current.clear();
      engineRef.current.activeLayers.clear();
      setBuiltCount(0);

      for (const el of layers) {
        el.dataset.layerState = 'pending';
      }

      engineRef.current.introStartedAt = performance.now();
      markIntroSeen();

      const scale = speedRef.current === 2 ? 0.55 : 1;
      // 0ms -> 1250ms: dark intro screen + cursor burst + orbit around MA badge
      // 1250ms -> 3100ms: fade intro backdrop, draw blue selection frames on Hero layers
      // Total intro <= 3.1s (strictly under 4s max)
      const heroStartTimer = window.setTimeout(() => {
        if (engineRef.current.phase !== 'intro-burst') return;
        engineRef.current.phase = 'intro-build';
        setPhase('intro-build');
        const heroLayers = layers.filter((el) => {
          const rect = el.getBoundingClientRect();
          return rect.top < window.innerHeight * 1.08;
        });
        heroLayers.forEach((el, idx) => {
          buildLayer(el, Math.round(idx * 95 * scale));
        });
      }, Math.round(1250 * scale));

      const introEndTimer = window.setTimeout(() => {
        if (engineRef.current.phase !== 'intro-build') return;
        engineRef.current.phase = 'active';
        setPhase('active');
      }, Math.round(3100 * scale));

      timersRef.current.push(heroStartTimer, introEndTimer);
      return;
    }

    // Active phase: ensure layers not yet built are marked pending, build visible ones immediately
    if (phase === 'active') {
      const unbuiltVisible: HTMLElement[] = [];
      for (const el of layers) {
        const id = el.dataset.layer || '';
        if (!builtSetRef.current.has(id) && !engineRef.current.activeLayers.has(id)) {
          if (!el.dataset.layerState) {
            el.dataset.layerState = 'pending';
          }
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
            unbuiltVisible.push(el);
          }
        }
      }
      unbuiltVisible.forEach((el, idx) => buildLayer(el, idx * (speedRef.current === 2 ? 55 : 95)));
    }
  }, [phase, reducedMotion, buildLayer, clearScheduledTimers, revealAllImmediately]);

  // IntersectionObserver + scroll scan for bulletproof scroll-driven layer construction
  useEffect(() => {
    if (
      reducedMotion ||
      phase === 'reduced' ||
      phase === 'skipped' ||
      phase === 'intro-burst'
    ) {
      return;
    }

    const scanViewportLayers = () => {
      const layers = getAllLayerElements();
      let stagger = 0;
      for (const el of layers) {
        const id = el.dataset.layer;
        if (!id || builtSetRef.current.has(id) || engineRef.current.activeLayers.has(id)) {
          continue;
        }
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 24 && rect.bottom > -24) {
          buildLayer(el, stagger * (speedRef.current === 2 ? 40 : 75));
          stagger += 1;
        }
      }
    };

    const layers = getAllLayerElements();
    const observer = new IntersectionObserver(
      (entries) => {
        let stagger = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          const id = el.dataset.layer;
          if (!id || builtSetRef.current.has(id) || engineRef.current.activeLayers.has(id)) {
            continue;
          }
          buildLayer(el, stagger * (speedRef.current === 2 ? 40 : 75));
          stagger += 1;
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' },
    );

    for (const el of layers) {
      const id = el.dataset.layer || '';
      if (!builtSetRef.current.has(id)) {
        observer.observe(el);
      }
    }

    scanViewportLayers();
    window.addEventListener('scroll', scanViewportLayers, { passive: true });
    window.addEventListener('resize', scanViewportLayers, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scanViewportLayers);
      window.removeEventListener('resize', scanViewportLayers);
    };
  }, [phase, reducedMotion, buildLayer]);

  // End-of-page smiley detector & gentle mouse tracking
  useEffect(() => {
    if (reducedMotion) return;

    const updateSmiley = () => {
      const contactEl = document.getElementById('contact');
      if (
        !contactEl ||
        engineRef.current.phase === 'intro-burst' ||
        engineRef.current.phase === 'skipped'
      ) {
        engineRef.current.smileyMode = false;
        return;
      }
      const docBottom = window.scrollY + window.innerHeight;
      const totalHeight = document.documentElement.scrollHeight;
      const nearBottom = docBottom >= totalHeight - 240;

      if (nearBottom) {
        const card = contactEl.querySelector<HTMLElement>('[data-contact-card="true"]');
        const rect = card?.getBoundingClientRect();
        const isDesktop = window.innerWidth >= 1080;
        engineRef.current.smileyMode = true;
        engineRef.current.smileyAnchor =
          isDesktop && rect
            ? {
                x: Math.min(window.innerWidth - 110, rect.right + 105),
                y: Math.max(180, Math.min(window.innerHeight - 190, rect.top + rect.height * 0.45)),
              }
            : {
                x: window.innerWidth / 2,
                y: Math.max(120, window.innerHeight - 140),
              };
      } else {
        engineRef.current.smileyMode = false;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      engineRef.current.pointer = { x: e.clientX, y: e.clientY, active: true };
    };
    const onPointerLeave = () => {
      engineRef.current.pointer.active = false;
    };

    updateSmiley();
    window.addEventListener('scroll', updateSmiley, { passive: true });
    window.addEventListener('resize', updateSmiley, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave);

    return () => {
      window.removeEventListener('scroll', updateSmiley);
      window.removeEventListener('resize', updateSmiley);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reducedMotion]);

  // Cancel Guided Tour immediately on ANY user scroll/touch/key/click gesture
  useEffect(() => {
    if (!touring) return;

    const cancelOnScrollOrTouch = () => {
      stopTour();
    };

    const cancelOnPointerDown = (e: Event) => {
      if (e.target instanceof HTMLElement && e.target.closest('[data-control-bar="true"]')) {
        return;
      }
      stopTour();
    };

    const cancelOnKey = (e: KeyboardEvent) => {
      if (
        ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ', 'Escape'].includes(
          e.key,
        )
      ) {
        stopTour();
      }
    };

    window.addEventListener('wheel', cancelOnScrollOrTouch, { passive: true });
    window.addEventListener('touchstart', cancelOnScrollOrTouch, { passive: true });
    window.addEventListener('pointerdown', cancelOnPointerDown, { passive: true });
    window.addEventListener('keydown', cancelOnKey);

    return () => {
      window.removeEventListener('wheel', cancelOnScrollOrTouch);
      window.removeEventListener('touchstart', cancelOnScrollOrTouch);
      window.removeEventListener('pointerdown', cancelOnPointerDown);
      window.removeEventListener('keydown', cancelOnKey);
    };
  }, [touring, stopTour]);

  const startTour = useCallback(() => {
    if (reducedMotion) return;
    if (engineRef.current.phase === 'intro-burst' || engineRef.current.phase === 'intro-build') {
      engineRef.current.phase = 'active';
      setPhase('active');
    }

    touringRef.current = true;
    setTouring(true);
    let lastTime = performance.now();
    let currentY = window.scrollY;

    const step = (now: number) => {
      if (!touringRef.current) return;
      const dt = Math.min(0.1, Math.max(0.008, (now - lastTime) / 1000));
      lastTime = now;

      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      if (currentY >= maxScroll - 4) {
        stopTour();
        return;
      }

      // Smooth constant speed: 280 px/s at 1x, 560 px/s at 2x (instant bypasses CSS smooth-scroll lag)
      const pxPerSec = speedRef.current === 2 ? 560 : 280;
      currentY = Math.min(maxScroll, currentY + pxPerSec * dt);
      window.scrollTo({ top: Math.round(currentY), behavior: 'instant' as ScrollBehavior });
      tourRafRef.current = requestAnimationFrame(step);
    };

    tourRafRef.current = requestAnimationFrame(step);
  }, [reducedMotion, stopTour]);

  const toggleTour = useCallback(() => {
    if (touringRef.current) {
      stopTour();
    } else {
      startTour();
    }
  }, [startTour, stopTour]);

  const skipAnimation = useCallback(() => {
    stopTour();
    markIntroSeen();
    engineRef.current.phase = 'skipped';
    engineRef.current.smileyMode = false;
    setPhase('skipped');
    revealAllImmediately();
  }, [revealAllImmediately, stopTour]);

  const replayAnimation = useCallback(() => {
    if (reducedMotion) return;
    stopTour();
    clearScheduledTimers();
    builtSetRef.current.clear();
    engineRef.current.activeLayers.clear();
    engineRef.current.smileyMode = false;
    window.scrollTo({ top: 0, behavior: 'auto' });
    setBarVisible(true);
    engineRef.current.phase = 'intro-burst';
    setPhase('intro-burst');
  }, [clearScheduledTimers, reducedMotion, stopTour]);

  const toggleSpeed = useCallback(() => {
    setSpeed((prev) => (prev === 1 ? 2 : 1));
  }, []);

  const closeBar = useCallback(() => {
    stopTour();
    if (
      engineRef.current.phase === 'intro-burst' ||
      engineRef.current.phase === 'intro-build' ||
      engineRef.current.phase === 'active'
    ) {
      revealAllImmediately();
      engineRef.current.phase = 'done';
      setPhase('done');
    }
    setBarVisible(false);
  }, [revealAllImmediately, stopTour]);

  return (
    <AnimationContext.Provider
      value={{
        phase,
        reducedMotion,
        speed,
        touring,
        barVisible,
        builtCount,
        totalCount,
        engineRef,
        skipAnimation,
        replayAnimation,
        toggleSpeed,
        toggleTour,
        stopTour,
        closeBar,
      }}
    >
      {children}
    </AnimationContext.Provider>
  );
}

export function useAnimationEngine(): AnimationContextValue {
  const ctx = useContext(AnimationContext);
  if (!ctx) {
    throw new Error('useAnimationEngine must be used inside AnimationProvider');
  }
  return ctx;
}
