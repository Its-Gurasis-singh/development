'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { AmbientParticles } from './AmbientParticles';
import { gallery, type GalleryItem } from '@/lib/wedding-data';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

function Tile({
  item,
  index,
  reduced,
  onOpen,
}: {
  item: GalleryItem;
  index: number;
  reduced: boolean;
  onOpen: (index: number) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [18, -18]);

  return (
    <motion.figure
      ref={ref}
      className="mb-4 break-inside-avoid"
      initial={
        reduced
          ? { opacity: 0 }
          : { opacity: 0, y: 34, clipPath: 'inset(10% 10% 10% 10% round 14px)' }
      }
      whileInView={{
        opacity: 1,
        y: 0,
        clipPath: 'inset(0% 0% 0% 0% round 14px)',
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.8,
        delay: reduced ? 0 : (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`Open photograph ${index + 1}`}
        className="group block w-full overflow-hidden rounded-xl border border-gold/30 shadow-card"
        style={{ aspectRatio: String(item.ratio) }}
        whileHover={reduced ? undefined : { scale: 1.02, boxShadow: '0 28px 60px -20px rgba(90,16,25,0.55)' }}
        whileTap={reduced ? undefined : { scale: 0.98 }}
        transition={{ duration: 0.35 }}
      >
        <motion.img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          style={{ y }}
          className="h-full w-full scale-[1.08] object-cover transition-[filter] duration-500 group-hover:brightness-105"
        />
      </motion.button>
    </motion.figure>
  );
}

export function Gallery() {
  const reduced = useReducedMotionPref();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [closing, setClosing] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);

  // The overlay unmounts on a timer rather than through AnimatePresence: a
  // hung exit animation would leave an invisible full-screen layer that eats
  // every tap on the page.
  const close = useCallback(() => {
    setClosing(true);
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(
      () => {
        setOpenIndex(null);
        setClosing(false);
      },
      reduced ? 0 : 280,
    );
  }, [reduced]);

  useEffect(
    () => () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    },
    [],
  );

  const open = useCallback((index: number) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setClosing(false);
    setOpenIndex(index);
  }, []);

  const step = useCallback(
    (direction: number) =>
      setOpenIndex((current) =>
        current === null
          ? current
          : (current + direction + gallery.length) % gallery.length,
      ),
    [],
  );

  useEffect(() => {
    if (openIndex === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };

    document.addEventListener('keydown', onKey);
    document.documentElement.classList.add('intro-locked');
    dialogRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('intro-locked');
    };
  }, [openIndex, close, step]);

  const active = openIndex === null ? null : gallery[openIndex];

  return (
    <section
      id="gallery"
      className="snap-section relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28"
    >
      <AmbientParticles variant="petal" count={10} />

      <SectionHeading
        eyebrow="Before the big day"
        title="Us, Mostly Laughing"
        subtitle="Tap a photograph to see it properly."
      />

      <div className="mx-auto mt-12 max-w-5xl columns-2 gap-4 md:columns-3">
        {gallery.map((item, index) => (
          <Tile
            key={item.src}
            item={item}
            index={index}
            reduced={reduced}
            onOpen={open}
          />
        ))}
      </div>

      {active && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-maroon-deep/85 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: closing ? 0 : 1 }}
          style={{ pointerEvents: closing ? 'none' : 'auto' }}
          transition={{ duration: reduced ? 0 : 0.28 }}
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          ref={dialogRef}
          tabIndex={-1}
        >
          <motion.img
            key={active.src}
            src={active.src}
            alt={active.alt}
            className="max-h-[78vh] w-auto max-w-full rounded-xl border border-gold/40 shadow-lift"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.88, y: 18 }}
            animate={
              closing
                ? { opacity: 0, scale: reduced ? 1 : 0.93 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{
              duration: reduced ? 0 : closing ? 0.24 : 0.42,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(event) => event.stopPropagation()}
          />

          <button
            type="button"
            onClick={close}
            aria-label="Close photograph"
            className="tap-target absolute right-4 top-4 flex items-center justify-center rounded-full border border-gold/50 bg-ivory/90 text-2xl leading-none text-maroon transition-transform duration-200 hover:scale-110"
          >
            ×
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              step(-1);
            }}
            aria-label="Previous photograph"
            className="tap-target absolute left-3 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-ivory/85 text-xl text-maroon transition-transform duration-200 hover:scale-110"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              step(1);
            }}
            aria-label="Next photograph"
            className="tap-target absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-ivory/85 text-xl text-maroon transition-transform duration-200 hover:scale-110"
          >
            ›
          </button>
        </motion.div>
      )}
    </section>
  );
}
