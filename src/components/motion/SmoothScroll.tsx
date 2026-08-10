'use client';

import {
  createContext, useCallback, useContext, useEffect, useRef, useState,
  type ReactNode,
} from 'react';
import { useReducedMotion } from 'framer-motion';
// Type-only import — erased at compile time, so it emits no require().
import type Lenis from 'lenis';

const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => useContext(LenisContext);

/**
 * Returns a scroll-to function that routes through Lenis when it's running
 * and falls back to native scrolling otherwise. Moves focus to the target
 * afterwards so smooth scroll doesn't break anchor navigation for keyboard users.
 */
export function useScrollTo() {
  const lenis = useLenis();

  return useCallback((hash: string) => {
    const el = document.querySelector<HTMLElement>(hash);
    if (!el) return;

    const focus = () => {
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
    };

    if (lenis) {
      lenis.scrollTo(el, { offset: -72, duration: 1.1, onComplete: focus });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(focus, 500);
    }
    if (history.replaceState) history.replaceState(null, '', hash);
  }, [lenis]);
}

/**
 * Inertial scroll. Lenis drives the real window scroll position, so
 * framer-motion's useScroll and IntersectionObserver keep working untouched.
 *
 * Lenis is loaded with a dynamic import inside the effect rather than a
 * top-level import. That keeps it out of the server bundle entirely — a
 * static import gets required during `next build`'s prerender pass, which is
 * both pointless (it's browser-only) and a hard build failure if the package
 * is ever missing. It also lands in its own lazy chunk instead of the shared
 * First Load JS.
 *
 * Not mounted for reduced-motion users or coarse pointers — native momentum
 * scrolling on touch is better than anything we'd synthesise.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion() ?? false;
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (reduced) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let cancelled = false;
    let instance: Lenis | null = null;

    import('lenis')
      .then(({ default: LenisCtor }) => {
        if (cancelled) return;

        instance = new LenisCtor({
          duration: 1.05,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 1.6,
        });

        const loop = (time: number) => {
          instance?.raf(time);
          rafRef.current = requestAnimationFrame(loop);
        };
        rafRef.current = requestAnimationFrame(loop);
        setLenis(instance);
      })
      .catch(() => {
        // Lenis failed to load — the page still scrolls natively.
        // Nothing here is load-bearing.
      });

    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      instance?.destroy();
      setLenis(null);
    };
  }, [reduced]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
