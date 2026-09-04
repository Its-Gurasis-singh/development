'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { MagneticButton } from './MagneticButton';
import { AmbientParticles } from './AmbientParticles';
import { whatsappHref } from '@/lib/links';
import { couple } from '@/lib/wedding-data';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.6 2 2.18 6.42 2.18 11.86c0 1.94.51 3.75 1.4 5.32L2 22l4.95-1.53a9.8 9.8 0 0 0 5.09 1.42h.01c5.43 0 9.85-4.42 9.85-9.86C21.9 6.42 17.48 2 12.04 2Zm0 17.9h-.01a8.2 8.2 0 0 1-4.16-1.14l-.3-.18-2.94.91.94-2.86-.2-.3a8.14 8.14 0 0 1-1.25-4.37c0-4.51 3.68-8.19 8.2-8.19 2.19 0 4.25.86 5.8 2.4a8.13 8.13 0 0 1 2.4 5.8c0 4.52-3.68 8.19-8.2 8.19Zm4.5-6.13c-.25-.13-1.46-.72-1.69-.8-.22-.08-.39-.12-.55.13-.16.24-.63.79-.77.95-.14.16-.28.18-.53.06-.25-.13-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.42.06-.64.31-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.52.1.46-.07 1.46-.6 1.66-1.18.21-.57.21-1.07.15-1.17-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

export function RsvpSection() {
  const reduced = useReducedMotionPref();

  return (
    <section
      id="rsvp"
      className="snap-section relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28"
    >
      <AmbientParticles variant="sparkle" count={12} />

      <SectionHeading
        eyebrow="One tap, that is all"
        title="Will You Be There?"
        subtitle="Send us a quick WhatsApp so we can save you a seat (and a plate)."
      />

      <motion.div
        className="relative mx-auto mt-12 flex max-w-xl flex-col items-center gap-5 text-center"
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative flex items-center justify-center">
          {!reduced && (
            <>
              <span className="pulse-ring absolute h-full w-full rounded-full bg-[#25D366]/30" />
              <span
                className="pulse-ring absolute h-full w-full rounded-full bg-[#25D366]/20"
                style={{ animationDelay: '1.2s' }}
              />
            </>
          )}
          <MagneticButton
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 bg-[#128C7E] text-ivory shadow-lift"
            strength={18}
          >
            <WhatsAppIcon />
            Confirm on WhatsApp
          </MagneticButton>
        </div>

        <p className="font-body text-sm text-ink/70">
          Kindly respond by <span className="text-maroon">10 January 2027</span> — the
          message opens ready to send, just add how many of you are coming.
        </p>
        <p className="font-script text-2xl text-gold-dark">{couple.hashtag}</p>
      </motion.div>
    </section>
  );
}

/** Always-reachable RSVP on phones, once the hero is behind you. */
export function StickyWhatsAppBar() {
  const reduced = useReducedMotionPref();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.75);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Always mounted, slid out of the way when hidden — nothing to leave behind.
  return (
    <motion.div
      className="safe-bottom fixed inset-x-0 bottom-0 z-50 border-t border-gold/40 bg-ivory/95 px-4 pt-3 backdrop-blur md:hidden"
      initial={false}
      // `y` stays in the target in both modes — dropping a property from the
      // target leaves the element stuck at its last value, off screen.
      animate={{ y: visible ? '0%' : '130%', opacity: visible ? 1 : 0 }}
      style={{ pointerEvents: visible ? 'auto' : 'none' }}
      transition={{ duration: reduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden={!visible}
    >
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
        className="tap-target flex w-full items-center justify-center gap-2 rounded-full bg-[#128C7E] px-6 py-3 font-body text-sm uppercase tracking-[0.2em] text-ivory shadow-card active:scale-[0.98]"
      >
        <WhatsAppIcon />
        Confirm on WhatsApp
      </a>
    </motion.div>
  );
}
