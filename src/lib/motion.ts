/**
 * Motion tokens — the single source of truth for the site's animation grammar.
 * No component should define its own easing curve or duration.
 */
import type { Transition, Variants } from 'framer-motion';

/** Easing. One expressive out-curve for entrances, one tight curve for hover/press. */
export const ease = {
  /** Entrances, reveals, pinned sequences. */
  out: [0.16, 1, 0.3, 1] as const,
  /** Micro-interactions: hover, press, focus. */
  press: [0.33, 1, 0.68, 1] as const,
  /** Symmetric — use only for loops and marquees. */
  inOut: [0.65, 0, 0.35, 1] as const,
};

/** Three duration tokens only. */
export const duration = {
  fast: 0.25,
  base: 0.7,
  slow: 1.2,
} as const;

/** Child delays. */
export const stagger = {
  /** Standard list/child cascade. */
  child: 0.06,
  /** Tighter cascade for dense grids and char-split text. */
  cascade: 0.032,
  /** Between sibling groups. */
  group: 0.12,
} as const;

export const transition = {
  fast: { duration: duration.fast, ease: ease.press },
  base: { duration: duration.base, ease: ease.out },
  slow: { duration: duration.slow, ease: ease.out },
} satisfies Record<string, Transition>;

/** Spring presets for scroll-linked and pointer-linked values. */
export const spring = {
  /** Scroll progress smoothing. */
  scroll: { stiffness: 90, damping: 24, mass: 0.4 },
  /** Pinned horizontal tracks — heavier so it feels like mass moving. */
  track: { stiffness: 60, damping: 22, mass: 0.6 },
  /** Cursor follower. */
  cursor: { stiffness: 420, damping: 38, mass: 0.35 },
  /** Magnetic elements. */
  magnet: { stiffness: 260, damping: 18, mass: 0.35 },
} as const;

/** Entrance travel distances (px). Kept small — reveals should feel like weight, not flight. */
export const distance = { sm: 14, md: 28, lg: 56 } as const;

/** Shared in-view config: fire before the element is centred, never re-run. */
export const viewport = { once: true, margin: '0px 0px -14% 0px' } as const;

/** Blur-to-sharp values used by Reveal. */
export const blur = { from: 'blur(8px)', to: 'blur(0px)' } as const;

export type Direction = 'up' | 'down' | 'left' | 'right' | 'none';

const offset = (direction: Direction, amount: number) => {
  switch (direction) {
    case 'up': return { y: amount };
    case 'down': return { y: -amount };
    case 'left': return { x: -amount };
    case 'right': return { x: amount };
    default: return {};
  }
};

/**
 * Build reveal variants. When `reduced` is true this collapses to opacity only —
 * every primitive routes through here so reduced-motion can't be forgotten in a component.
 */
export function revealVariants(
  reduced: boolean,
  direction: Direction = 'up',
  amount: number = distance.md,
  useBlur = true,
): Variants {
  if (reduced) {
    return {
      hidden: { opacity: 0 },
      visible: { opacity: 1, transition: { duration: duration.fast, ease: ease.press } },
    };
  }
  return {
    hidden: { opacity: 0, ...offset(direction, amount), filter: useBlur ? blur.from : 'none' },
    visible: {
      opacity: 1, x: 0, y: 0, filter: useBlur ? blur.to : 'none',
      transition: transition.base,
    },
  };
}

/** Container variants for staggered children. */
export function staggerVariants(delay = 0, step: number = stagger.child): Variants {
  return {
    hidden: {},
    visible: { transition: { delayChildren: delay, staggerChildren: step } },
  };
}

/** Clamp helper for scroll-linked maths. */
export const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);
