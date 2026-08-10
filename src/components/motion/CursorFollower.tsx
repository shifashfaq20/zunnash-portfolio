'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { spring, transition } from '@/lib/motion';

const INTERACTIVE = 'a, button, [role="button"], input, select, textarea, [data-cursor]';

/**
 * Ring that trails the pointer and swells over interactive targets.
 * Only mounts for fine pointers on wide viewports, and never for reduced motion.
 * The native cursor stays visible — hiding it costs more in usability than it
 * buys in atmosphere.
 */
export default function CursorFollower() {
  const reduced = useReducedMotion() ?? false;
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, spring.cursor);
  const sy = useSpring(y, spring.cursor);

  useEffect(() => {
    if (reduced) return;
    const mq = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, [reduced]);

  useEffect(() => {
    if (!enabled) return;

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (t?.closest?.(INTERACTIVE)) setActive(true);
    };
    const out = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (t?.closest?.(INTERACTIVE)) setActive(false);
    };
    const leave = () => setVisible(false);

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    window.addEventListener('pointerout', out, { passive: true });
    document.addEventListener('pointerleave', leave);

    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      window.removeEventListener('pointerout', out);
      document.removeEventListener('pointerleave', leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[70] hidden lg:block"
    >
      <motion.div
        animate={{
          scale: active ? 2.6 : 1,
          opacity: visible ? (active ? 0.9 : 0.55) : 0,
        }}
        transition={transition.fast}
        className="-ml-4 -mt-4 h-8 w-8 rounded-full border border-pastel-rose-dark/70 bg-pastel-pink/10 backdrop-blur-[1px]"
      />
    </motion.div>
  );
}
