'use client';

import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { spring } from '@/lib/motion';

/** Hairline read-out of page progress. Fixed, transform-only, never focusable. */
export default function ScrollProgress() {
  const reduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, spring.scroll);

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: reduced ? scrollYProgress : scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-pastel-pink-dark via-pastel-lavender-dark to-pastel-blue-dark"
    />
  );
}
