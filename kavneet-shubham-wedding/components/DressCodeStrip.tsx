'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { events } from '@/lib/wedding-data';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { cn } from '@/lib/utils';

export function DressCodeStrip() {
  const reduced = useReducedMotionPref();
  const [active, setActive] = useState<string | null>(null);

  return (
    <section
      id="dress-code"
      className="snap-section relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28"
    >
      <SectionHeading
        eyebrow="Come colour-coordinated"
        title="Dress Code"
        subtitle="Tap any swatch to see exactly which shade we mean."
      />

      <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event, index) => (
          <motion.article
            key={event.id}
            className="rounded-2xl border bg-ivory/90 p-5 shadow-card"
            style={{ borderColor: `${event.accent}33` }}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 34, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.7,
              delay: reduced ? 0 : index * 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p
              className="font-body text-[0.6rem] uppercase tracking-[0.28em]"
              style={{ color: event.accent }}
            >
              {event.name}
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-maroon">
              {event.dressCode}
            </h3>

            <ul className="mt-4 flex items-center gap-3">
              {event.swatches.map((swatch) => {
                const key = `${event.id}-${swatch.hex}`;
                const isActive = active === key;
                return (
                  <li key={key}>
                    <motion.button
                      type="button"
                      onClick={() => setActive(isActive ? null : key)}
                      aria-pressed={isActive}
                      aria-label={`${swatch.name}, ${swatch.hex}`}
                      className={cn(
                        'tap-target relative flex items-center justify-center rounded-full',
                      )}
                      whileTap={reduced ? undefined : { scale: 0.9 }}
                    >
                      <motion.span
                        className="block rounded-full border border-black/10"
                        style={{ backgroundColor: swatch.hex }}
                        animate={{
                          width: isActive ? 40 : 30,
                          height: isActive ? 40 : 30,
                          boxShadow: isActive
                            ? `0 0 0 3px ${event.accent}55, 0 10px 22px -10px ${swatch.hex}`
                            : '0 0 0 0px rgba(0,0,0,0)',
                        }}
                        transition={{ duration: reduced ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </motion.button>
                  </li>
                );
              })}
            </ul>

            {/* fixed height so expanding a swatch never shifts the layout */}
            <div className="mt-3 h-9">
              <AnimatePresence mode="wait" initial={false}>
                {event.swatches
                  .filter((swatch) => active === `${event.id}-${swatch.hex}`)
                  .map((swatch) => (
                    <motion.p
                      key={swatch.hex}
                      className="font-body text-xs text-ink/75"
                      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                    >
                      <span className="font-display text-base text-maroon">
                        {swatch.name}
                      </span>
                      <br />
                      <span className="uppercase tracking-[0.18em] text-ink/55">
                        {swatch.hex}
                      </span>
                    </motion.p>
                  ))}
              </AnimatePresence>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
