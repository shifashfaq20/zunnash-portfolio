'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import {
  revealVariants, staggerVariants, viewport, distance, transition, stagger,
  type Direction,
} from '@/lib/motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Entrance travel direction. */
  direction?: Direction;
  /** Seconds of delay before this element starts. */
  delay?: number;
  /** Travel distance token. */
  amount?: keyof typeof distance;
  /** Blur-to-sharp on entrance. Turn off over imagery where it reads as a render glitch. */
  blur?: boolean;
  /** Animate on mount instead of on scroll — for above-the-fold content. */
  trigger?: 'inView' | 'mount';
}

/**
 * The one entrance wrapper. Animates transform + opacity + filter only —
 * never layout properties, so it can't cause CLS.
 */
export function Reveal({
  children,
  className,
  direction = 'up',
  delay = 0,
  amount = 'md',
  blur = true,
  trigger = 'inView',
}: RevealProps) {
  const reduced = useReducedMotion() ?? false;
  const variants = revealVariants(reduced, direction, distance[amount], blur && !reduced);

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      {...(trigger === 'mount'
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport })}
      transition={{ ...transition.base, delay }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** 'child' for lists, 'cascade' for dense grids. */
  step?: 'child' | 'cascade' | 'group';
  trigger?: 'inView' | 'mount';
}

/** Parent for a run of <StaggerItem>s. Children inherit the cascade automatically. */
export function Stagger({
  children, className, delay = 0, step = 'child', trigger = 'inView',
}: StaggerProps) {
  return (
    <motion.div
      className={className}
      variants={staggerVariants(delay, stagger[step])}
      initial="hidden"
      {...(trigger === 'mount'
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport })}
    >
      {children}
    </motion.div>
  );
}

/** Child of <Stagger>. Timing comes from the parent — never set a delay here. */
export function StaggerItem({
  children,
  className,
  direction = 'up',
  amount = 'sm',
  blur = false,
}: Omit<RevealProps, 'delay' | 'trigger'>) {
  const reduced = useReducedMotion() ?? false;
  return (
    <motion.div
      className={className}
      variants={revealVariants(reduced, direction, distance[amount], blur && !reduced)}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;
