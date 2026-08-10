'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ease, duration } from '@/lib/motion';
import { useLenis } from './SmoothScroll';

const KEY = 'za-intro-seen';

/**
 * Masked wipe with a short count-up, then the panel lifts and the navbar and
 * hero take over the sequence.
 *
 * The page renders underneath from the first frame — this is an overlay, not a
 * gate — and it runs once per session, so repeat navigation never pays for it.
 */
export default function PageIntro({ onDone }: { onDone?: () => void }) {
  const reduced = useReducedMotion() ?? false;
  const lenis = useLenis();
  const [playing, setPlaying] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduced) { onDone?.(); return; }
    if (sessionStorage.getItem(KEY)) { onDone?.(); return; }

    sessionStorage.setItem(KEY, '1');
    setPlaying(true);

    // Pause the scroller rather than setting body overflow — body already has
    // an overflow rule of its own, and Lenis keeps handling wheel events
    // regardless of what body's overflow says.
    lenis?.stop();
    window.scrollTo(0, 0);

    const start = performance.now();
    const total = 900;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / total);
      setCount(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const exit = window.setTimeout(() => {
      setPlaying(false);
      lenis?.start();
      onDone?.();
    }, total + 220);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(exit);
      lenis?.start();
    };
  }, [reduced, onDone, lenis]);

  return (
    <AnimatePresence>
      {playing && (
        <motion.div
          key="intro"
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: duration.slow, ease: ease.out }}
          className="fixed inset-0 z-[100] flex items-end justify-between bg-pastel-cream px-6 pb-10 lg:px-10"
        >
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: duration.base, ease: ease.out, delay: 0.08 }}
              className="font-serif text-[13vw] font-bold leading-[0.85] text-text-primary lg:text-[8vw]"
            >
              Zunnash
            </motion.p>
          </div>
          <p className="pb-2 font-serif text-2xl tabular-nums text-text-muted lg:text-4xl">
            {String(count).padStart(3, '0')}
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, ease: 'linear' }}
            className="absolute inset-x-0 bottom-0 h-px origin-left bg-pastel-rose-dark/40"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
