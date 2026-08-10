'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { ease, duration, stagger, viewport } from '@/lib/motion';

type Tag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';

interface SplitTextProps {
  text: string;
  /** Rendered element. Defaults to a span so it can sit inside any heading. */
  as?: Tag;
  /** Split granularity. Char is the display-type treatment; word is the default for section titles. */
  by?: 'word' | 'char';
  className?: string;
  /** Extra classes applied to every unit — useful for per-letter tracking. */
  unitClassName?: string;
  delay?: number;
  /** Override the cascade step. Defaults to token values. */
  step?: number;
  /** Animate on mount rather than on scroll. */
  trigger?: 'inView' | 'mount';
  /** Index of the word to accent (matches the old SectionTitle behaviour). */
  highlightIndex?: number;
  highlightClassName?: string;
}

/**
 * Splits a string and lifts each unit out from behind a mask.
 * Not a fade — the clip edge is what makes it read as typography rather than UI.
 *
 * Reduced motion collapses to a single opacity transition on the whole string,
 * and the source text stays available to screen readers via aria-label either way.
 */
export default function SplitText({
  text,
  as = 'span',
  by = 'word',
  className = '',
  unitClassName = '',
  delay = 0,
  step,
  trigger = 'inView',
  highlightIndex,
  highlightClassName = 'text-gradient',
}: SplitTextProps) {
  const reduced = useReducedMotion() ?? false;
  const MotionTag = motion[as] as typeof motion.span;

  const words = text.split(' ');
  const cascade = step ?? (by === 'char' ? stagger.cascade : stagger.child);

  const container: Variants = {
    hidden: {},
    visible: {
      transition: reduced
        ? { duration: duration.fast }
        : { delayChildren: delay, staggerChildren: cascade },
    },
  };

  const unit: Variants = reduced
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { y: '115%' },
        visible: { y: '0%', transition: { duration: duration.base, ease: ease.out } },
      };

  const trig =
    trigger === 'mount'
      ? ({ animate: 'visible' } as const)
      : ({ whileInView: 'visible', viewport } as const);

  if (reduced) {
    return (
      <MotionTag
        className={className}
        variants={container}
        initial="hidden"
        {...trig}
        transition={{ duration: duration.fast, delay }}
      >
        {highlightIndex === undefined
          ? text
          : words.map((w, i) => (
              <span key={`${w}-${i}`} className={i === highlightIndex ? highlightClassName : undefined}>
                {w}{i < words.length - 1 ? ' ' : ''}
              </span>
            ))}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      aria-label={text}
      variants={container}
      initial="hidden"
      {...trig}
    >
      <span aria-hidden="true">
        {words.map((word, wi) => {
          const accent = wi === highlightIndex ? highlightClassName : '';

          if (by === 'word') {
            return (
              <span key={`${word}-${wi}`} className="inline-block">
                {/* padding + negative margin keeps descenders out of the clip edge */}
                <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] px-[0.04em] -mx-[0.04em]">
                  <motion.span variants={unit} className={`inline-block ${accent} ${unitClassName}`}>
                    {word}
                  </motion.span>
                </span>
                {wi < words.length - 1 ? ' ' : ''}
              </span>
            );
          }

          return (
            <span key={`${word}-${wi}`} className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, ci) => (
                <span
                  key={`${char}-${ci}`}
                  className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] px-[0.04em] -mx-[0.04em]"
                >
                  <motion.span variants={unit} className={`inline-block ${accent} ${unitClassName}`}>
                    {char}
                  </motion.span>
                </span>
              ))}
              {wi < words.length - 1 ? ' ' : ''}
            </span>
          );
        })}
      </span>
    </MotionTag>
  );
}
