'use client';

import { motion } from 'framer-motion';
import { Monogram } from './Monogram';
import { Divider } from './Ornaments';
import { couple } from '@/lib/wedding-data';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

export function Footer() {
  const reduced = useReducedMotionPref();

  return (
    <footer className="relative overflow-hidden border-t border-gold/30 bg-cream/60 px-4 pb-28 pt-16 text-center sm:px-6 sm:pb-16">
      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, rotate: -6 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <Monogram reduced={reduced} className="mx-auto h-24 w-24 sm:h-28 sm:w-28" />
      </motion.div>

      <motion.p
        className="shimmer-text mt-6 font-display text-2xl font-semibold sm:text-4xl"
        initial={{ opacity: 0, y: reduced ? 0 : 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        {couple.hashtag}
      </motion.p>

      <p className="mt-3 font-body text-xs uppercase tracking-[0.3em] text-ink/60">
        Tag your photographs — we want every single one
      </p>

      <Divider className="mx-auto mt-6 h-5 w-48 sm:w-64" />

      <p className="mt-6 font-script text-2xl text-maroon sm:text-3xl">
        {couple.brideFull} &amp; {couple.groomFull}
      </p>
      <p className="mt-2 font-body text-xs tracking-[0.2em] text-ink/55">
        {couple.weddingDayLabel}
      </p>

      {/* monogram repeat */}
      <div
        className="mt-8 flex flex-wrap items-center justify-center gap-3 opacity-45"
        aria-hidden="true"
      >
        {Array.from({ length: 7 }, (_, index) => (
          <motion.span
            key={index}
            className="font-display text-sm tracking-[0.3em] text-gold-dark"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: reduced ? 0 : index * 0.06 }}
          >
            {couple.monogram}
          </motion.span>
        ))}
      </div>
    </footer>
  );
}
