'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { spring } from '@/lib/motion';

/**
 * A vertical rule that draws itself as the section passes.
 * Scales on the Y axis only — no height animation, so no layout work on scroll.
 */
export default function ScrollRule({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 80%', 'end 60%'],
  });
  const scaleY = useSpring(scrollYProgress, spring.scroll);

  return (
    <div ref={ref} aria-hidden="true" className={`absolute inset-y-0 w-px ${className}`}>
      <div className="absolute inset-0 bg-pastel-pink/15" />
      <motion.div
        style={{ scaleY: reduced ? 1 : scaleY }}
        className="absolute inset-0 origin-top bg-gradient-to-b from-pastel-pink-dark via-pastel-lavender-dark to-transparent"
      />
    </div>
  );
}
