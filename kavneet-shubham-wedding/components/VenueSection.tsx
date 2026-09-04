'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { MagneticButton } from './MagneticButton';
import { mainVenue } from '@/lib/wedding-data';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

const MAP_SRC = `https://www.google.com/maps?q=${encodeURIComponent(
  mainVenue.mapQuery,
)}&output=embed`;

export function VenueSection() {
  const reduced = useReducedMotionPref();

  return (
    <section
      id="venue"
      className="snap-section relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28"
    >
      <SectionHeading
        eyebrow="Where to find us"
        title="The Venue"
        subtitle="Directions, parking and a pin you can drop straight into Maps."
      />

      <div className="mx-auto mt-12 grid max-w-5xl items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div className="text-center md:text-left">
          {/* the pin drops in */}
          <motion.div
            className="relative mx-auto h-24 w-16 md:mx-0"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -110 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={
              reduced
                ? { duration: 0.4 }
                : { type: 'spring', stiffness: 220, damping: 12, mass: 0.9 }
            }
          >
            <svg viewBox="0 0 48 64" className="h-20 w-14" aria-hidden="true">
              <path
                d="M24 2c11 0 20 9 20 20 0 14-20 40-20 40S4 36 4 22C4 11 13 2 24 2Z"
                fill="#7A1B26"
              />
              <circle cx="24" cy="21" r="8" fill="#FDF8EF" />
              <circle cx="24" cy="21" r="4" fill="#C9A227" />
            </svg>
            <motion.span
              className="absolute -bottom-1 left-1/2 h-2 w-12 -translate-x-1/2 rounded-full bg-maroon/25 blur-[2px]"
              initial={reduced ? { opacity: 0.4 } : { scaleX: 0.2, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: reduced ? 0 : 0.45 }}
            />
          </motion.div>

          <motion.h3
            className="mt-6 font-display text-3xl font-semibold text-maroon"
            initial={{ opacity: 0, y: reduced ? 0 : 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {mainVenue.name}
          </motion.h3>

          <motion.address
            className="mt-3 font-body text-sm not-italic leading-relaxed text-ink/75"
            initial={{ opacity: 0, y: reduced ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            {mainVenue.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </motion.address>

          <div className="mt-6 flex justify-center md:justify-start">
            <MagneticButton
              href={mainVenue.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-maroon/30 bg-maroon text-ivory hover:shadow-lift"
            >
              Get directions
            </MagneticButton>
          </div>
        </div>

        <motion.div
          className="overflow-hidden rounded-2xl border border-gold/40 shadow-card"
          initial={
            reduced
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  scale: 0.94,
                  clipPath: 'inset(12% 12% 12% 12% round 16px)',
                }
          }
          whileInView={{
            opacity: 1,
            scale: 1,
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
          }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <iframe
            title={`Map showing ${mainVenue.name}`}
            src={MAP_SRC}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[260px] w-full border-0 sm:h-[360px]"
            allowFullScreen
          />
        </motion.div>
      </div>
    </section>
  );
}
