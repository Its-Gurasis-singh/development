'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { AmbientParticles } from './AmbientParticles';
import { Clapperboard, Nazar, Sunflower } from './Ornaments';
import { story } from '@/lib/wedding-data';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

const ICONS = [Clapperboard, Sunflower, Nazar];

export function StorySection() {
  const reduced = useReducedMotionPref();

  return (
    <section
      id="story"
      className="snap-section relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28"
    >
      <AmbientParticles variant="lotus" count={9} />

      <SectionHeading
        eyebrow="How we got here"
        title="Our Story"
        subtitle="Three chapters, one very long group chat."
      />

      <ol className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-3">
        {story.map((chapter, index) => {
          const Icon = ICONS[index % ICONS.length];
          return (
            <motion.li
              key={chapter.year}
              className="ornate-frame group relative overflow-hidden rounded-2xl bg-ivory/90 p-6 text-center shadow-card"
              initial={
                reduced
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      y: 40,
                      // Keep all four inset values symmetrical — mixed forms
                      // normalise to different shapes and stop interpolating.
                      clipPath: 'inset(8% 8% 8% 8% round 16px)',
                    }
              }
              whileInView={{
                opacity: 1,
                y: 0,
                clipPath: 'inset(0% 0% 0% 0% round 16px)',
              }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.85,
                delay: reduced ? 0 : index * 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={reduced ? undefined : { y: -6, scale: 1.015 }}
            >
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cream text-gold-dark shadow-inner">
                <Icon className="h-9 w-9" />
              </span>
              <h3 className="mt-4 font-display text-2xl font-semibold text-maroon">
                {chapter.year}
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-ink/75">
                {chapter.text}
              </p>
              <span className="pointer-events-none absolute inset-x-8 bottom-3 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}
