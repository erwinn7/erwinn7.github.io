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
import type { AnimPhase, EngineMutableState } from './types';

const INTRO_SESSION_KEY = 'meldi-portfolio-intro-seen-v1';

interface AnimationContextValue {
  phase: AnimPhase;
  reducedMotion: boolean;
  engineRef: MutableRefObject<EngineMutableState>;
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

  const builtSetRef = useRef<Set<string>>(new Set());
  const timersRef = useRef<number[]>([]);

  const engineRef = useRef<EngineMutableState>({
    phase: detectReducedMotion() ? 'reduced' : hasSeenIntro() ? 'active' : 'intro-burst',
    introStartedAt: typeof performance !== 'undefined' ? performance.now() : 0,
    introPhaseMs: 0,
    speed: 1,
    activeLayers: new Map(),
    smileyMode: false,
    smileyAnchor: null,
    pointer: { x: -999, y: -999, active: false },
    cursorCount: 16,
  });

  const clearScheduledTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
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
  }, [clearScheduledTimers]);

  const buildLayer = useCallback((el: HTMLElement, delayMs = 0) => {
    const id = el.dataset.layer;
    if (!id) return;
    if (builtSetRef.current.has(id) || engineRef.current.activeLayers.has(id)) return;
    if (engineRef.current.phase === 'reduced') {
      el.dataset.layerState = 'built';
      builtSetRef.current.add(id);
      return;
    }

    const startBuild = () => {
      if (builtSetRef.current.has(id)) return;
      if (engineRef.current.phase === 'reduced') {
        el.dataset.layerState = 'built';
        builtSetRef.current.add(id);
        return;
      }

      const durationMs = 720;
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
        engineRef.current.phase = 'reduced';
        setPhase('reduced');
        revealAllImmediately();
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [revealAllImmediately]);

  useEffect(() => {
    engineRef.current.phase = phase;
  }, [phase]);

  // Initialize layers + Intro orchestration (total intro <= 3.1s, strictly under 4s)
  useEffect(() => {
    const layers = getAllLayerElements();

    if (reducedMotion || phase === 'reduced') {
      revealAllImmediately();
      return;
    }

    if (phase === 'intro-burst') {
      clearScheduledTimers();
      builtSetRef.current.clear();
      engineRef.current.activeLayers.clear();

      for (const el of layers) {
        el.dataset.layerState = 'pending';
      }

      engineRef.current.introStartedAt = performance.now();
      markIntroSeen();

      const heroStartTimer = window.setTimeout(() => {
        if (engineRef.current.phase !== 'intro-burst') return;
        engineRef.current.phase = 'intro-build';
        setPhase('intro-build');
        const heroLayers = layers.filter((el) => {
          const rect = el.getBoundingClientRect();
          return rect.top < window.innerHeight * 1.08;
        });
        heroLayers.forEach((el, idx) => {
          buildLayer(el, Math.round(idx * 95));
        });
      }, 1250);

      const introEndTimer = window.setTimeout(() => {
        if (engineRef.current.phase !== 'intro-build') return;
        engineRef.current.phase = 'active';
        setPhase('active');
      }, 3100);

      timersRef.current.push(heroStartTimer, introEndTimer);
      return;
    }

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
      unbuiltVisible.forEach((el, idx) => buildLayer(el, idx * 95));
    }
  }, [phase, reducedMotion, buildLayer, clearScheduledTimers, revealAllImmediately]);

  // IntersectionObserver + passive scroll scan for scroll-driven layer construction
  useEffect(() => {
    if (reducedMotion || phase === 'reduced' || phase === 'intro-burst') {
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
          buildLayer(el, stagger * 75);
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
          buildLayer(el, stagger * 75);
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

  // End-of-page smiley detector & gentle pointer tracking
  useEffect(() => {
    if (reducedMotion) return;

    const updateSmiley = () => {
      const contactEl = document.getElementById('contact');
      if (!contactEl || engineRef.current.phase === 'intro-burst') {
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
                y: Math.max(120, window.innerHeight - 120),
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

  return (
    <AnimationContext.Provider value={{ phase, reducedMotion, engineRef }}>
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
