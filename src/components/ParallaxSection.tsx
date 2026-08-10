'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { spring } from '@/lib/motion';

interface ParallaxSectionProps {
  children: ReactNode;
  className?: string;
  /** Multiplier on a 100px travel. Positive drifts down, negative drifts up. */
  speed?: number;
}

/**
 * Renamed from ParallexSection. Transform-only, springed, and completely
 * inert under reduced motion.
 */
export default function ParallaxSection({
  children,
  className = '',
  speed = 0.3,
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const raw = useTransform(scrollYProgress, [0, 1], [speed * -50, speed * 50]);
  const y = useSpring(raw, spring.scroll);

  return (
    <motion.div ref={ref} style={reduced ? undefined : { y }} className={className}>
      {children}
    </motion.div>
  );
}
