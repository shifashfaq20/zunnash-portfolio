'use client';

import { useRef } from 'react';
import {
  motion, useAnimationFrame, useMotionValue, useScroll, useSpring,
  useTransform, useVelocity, useReducedMotion,
} from 'framer-motion';

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return range === 0 ? min : ((((v - min) % range) + range) % range) + min;
};

interface VelocityMarqueeProps {
  children: string;
  className?: string;
  /** Baseline drift speed in % of the strip per second. */
  baseVelocity?: number;
  /** Repeats rendered. Four is enough to cover any viewport at these sizes. */
  repeat?: number;
}

/**
 * Oversized type that drifts continuously and speeds up — and reverses —
 * with scroll velocity. For reduced motion it renders as a single static line.
 */
export default function VelocityMarquee({
  children,
  className = '',
  baseVelocity = 2.5,
  repeat = 4,
}: VelocityMarqueeProps) {
  const reduced = useReducedMotion() ?? false;
  const baseX = useMotionValue(0);
  const directionRef = useRef(1);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smooth = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [-1000, 0, 1000], [-4, 1, 4], { clamp: false });

  const x = useTransform(baseX, (v) => `${wrap(-100 / repeat, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduced) return;
    let moveBy = directionRef.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) directionRef.current = -1;
    else if (f > 0) directionRef.current = 1;
    moveBy += directionRef.current * moveBy * Math.abs(f);
    baseX.set(baseX.get() + moveBy);
  });

  if (reduced) {
    return (
      <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-hidden="true">
        <span className="mr-10">{children}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-hidden="true">
      <motion.div style={{ x }} className="inline-flex whitespace-nowrap will-change-transform">
        {Array.from({ length: repeat }).map((_, i) => (
          <span key={i} className="mr-10 inline-block">{children}</span>
        ))}
      </motion.div>
    </div>
  );
}
