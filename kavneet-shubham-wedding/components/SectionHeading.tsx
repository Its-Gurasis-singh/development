'use client';

import { motion } from 'framer-motion';
import { Divider } from './Ornaments';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { cn } from '@/lib/utils';

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, subtitle, className }: Props) {
  const reduced = useReducedMotionPref();

  return (
    <div className={cn('mx-auto max-w-2xl text-center', className)}>
      {eyebrow && (
        <motion.p
          className="font-body text-[0.62rem] uppercase tracking-[0.42em] text-gold-dark sm:text-xs"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6 }}
        >
          {eyebrow}
        </motion.p>
      )}

      {/* Masked line reveal: the title rides up from behind its own edge.
          The observed element is the unclipped <h2>; the span inside is driven
          by variants — watching the hidden span itself would never trigger,
          because a clipped element has no intersection area to measure. */}
      <motion.h2
        className="mt-3 block overflow-hidden pb-1 font-display text-3xl font-semibold text-maroon sm:text-5xl"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.5 }}
      >
        <motion.span
          className="block"
          variants={{
            hidden: reduced ? { opacity: 0 } : { opacity: 0, y: '110%' },
            shown: { opacity: 1, y: '0%' },
          }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          {title}
        </motion.span>
      </motion.h2>

      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, scaleX: 0.3 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        <Divider className="mx-auto mt-4 h-5 w-52 sm:w-64" />
      </motion.div>

      {subtitle && (
        <motion.p
          className="mt-4 font-body text-sm text-ink/70 sm:text-base"
          initial={{ opacity: 0, y: reduced ? 0 : 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
