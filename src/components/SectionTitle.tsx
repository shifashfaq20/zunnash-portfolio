//SectionTitle.tsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface SectionTitleProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export default function SectionTitle({
  subtitle,
  title,
  description,
  align = 'center',
  light = false,
}: SectionTitleProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}
    >
      {subtitle && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className={`inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.2em] uppercase mb-4 ${
            light
              ? 'bg-white/20 text-white/90'
              : 'bg-pastel-pink-light/60 text-pastel-rose-dark'
          }`}
        >
          {subtitle}
        </motion.span>
      )}
      <h2
        className={`font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 ${
          light ? 'text-white' : 'text-text-primary'
        }`}
      >
        {title.split(' ').map((word, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 + i * 0.08 }}
            className="inline-block mr-3"
          >
            {i === Math.floor(title.split(' ').length / 2) ? (
              <span className={light ? 'text-pastel-pink' : 'text-gradient'}>{word}</span>
            ) : (
              word
            )}
          </motion.span>
        ))}
      </h2>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ delay: 0.4, duration: 0.6 }}
        className={`decorative-line ${align === 'center' ? 'mx-auto' : ''} mb-4`}
      />
      {description && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className={`max-w-2xl text-base md:text-lg leading-relaxed ${
            align === 'center' ? 'mx-auto' : ''
          } ${light ? 'text-white/80' : 'text-text-secondary'}`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}