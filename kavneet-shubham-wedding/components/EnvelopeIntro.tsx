'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Monogram } from './Monogram';
import { CornerFloral } from './Ornaments';
import { couple } from '@/lib/wedding-data';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

type Stage = 'sealed' | 'opening' | 'gates';

type Props = {
  /** Fired the moment the gates start parting — the hero begins animating. */
  onReveal: () => void;
  /** Fired once the overlay is fully off screen and can be unmounted. */
  onDone: () => void;
};

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

export function EnvelopeIntro({ onReveal, onDone }: Props) {
  const reduced = useReducedMotionPref();
  const [stage, setStage] = useState<Stage>('sealed');
  const [flapBehind, setFlapBehind] = useState(false);
  const timers = useRef<number[]>([]);

  // Lock the page while the invite is still sealed.
  useEffect(() => {
    document.documentElement.classList.add('intro-locked');
    return () => {
      document.documentElement.classList.remove('intro-locked');
      timers.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const open = useCallback(() => {
    if (stage !== 'sealed') return;

    if (reduced) {
      setStage('gates');
      onReveal();
      timers.current.push(window.setTimeout(onDone, 420));
      return;
    }

    setStage('opening');
    timers.current.push(window.setTimeout(() => setFlapBehind(true), 420));
    timers.current.push(
      window.setTimeout(() => {
        setStage('gates');
        onReveal();
      }, 3000),
    );
    timers.current.push(window.setTimeout(onDone, 4000));
  }, [onDone, onReveal, reduced, stage]);

  const opened = stage !== 'sealed';
  const parting = stage === 'gates';

  return (
    <motion.div
      className="fixed inset-0 z-[90] overflow-hidden"
      initial={false}
      animate={parting && reduced ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.4 }}
      aria-hidden={parting}
    >
      {/* --- The two gates that part to reveal the invitation --- */}
      {(['left', 'right'] as const).map((side) => (
        <motion.div
          key={side}
          className="absolute top-0 h-full w-[50.5vw] bg-ivory"
          style={{
            left: side === 'left' ? 0 : undefined,
            right: side === 'right' ? 0 : undefined,
            backgroundImage:
              'radial-gradient(circle at 50% 30%, rgba(201,162,39,0.14), transparent 60%)',
            boxShadow:
              side === 'left'
                ? 'inset -12px 0 24px -18px rgba(90,16,25,0.6)'
                : 'inset 12px 0 24px -18px rgba(90,16,25,0.6)',
          }}
          initial={false}
          animate={{
            x: parting && !reduced ? (side === 'left' ? '-101%' : '101%') : '0%',
          }}
          transition={{ duration: 1.05, ease: [0.83, 0, 0.17, 1] }}
        >
          <CornerFloral
            className={`pointer-events-none absolute h-32 w-32 opacity-70 sm:h-44 sm:w-44 ${
              side === 'left' ? 'left-2 top-2' : 'right-2 top-2 -scale-x-100'
            }`}
          />
          <CornerFloral
            className={`pointer-events-none absolute h-32 w-32 opacity-70 sm:h-44 sm:w-44 ${
              side === 'left'
                ? 'bottom-2 left-2 -scale-y-100'
                : 'bottom-2 right-2 -scale-100'
            }`}
          />
        </motion.div>
      ))}

      {/* --- The envelope itself --- */}
      <motion.button
        type="button"
        onClick={open}
        aria-label={opened ? 'Opening invitation' : 'Tap to open the invitation'}
        className="absolute inset-0 z-10 flex w-full cursor-pointer flex-col items-center justify-center gap-6 px-6 focus-visible:outline-none"
        initial={false}
        animate={{ opacity: parting ? 0 : 1, scale: parting ? 1.08 : 1 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <motion.p
          className="font-display text-xs uppercase tracking-[0.42em] text-maroon/70 sm:text-sm"
          initial={reduced ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {couple.blessing} &nbsp; You are invited
        </motion.p>

        <div className="perspective relative">
          <div className="relative h-[190px] w-[290px] sm:h-[240px] sm:w-[370px]">
            {/* envelope back */}
            <div className="absolute inset-0 rounded-lg border border-gold/60 bg-cream shadow-card" />

            {/* the letter */}
            <motion.div
              className="absolute inset-x-[7%] top-[7%] z-10 flex h-[86%] flex-col items-center justify-center gap-2 rounded-md border border-gold/50 bg-ivory shadow-lift"
              initial={false}
              animate={
                reduced
                  ? { y: 0 }
                  : { y: opened ? '-52%' : '4%', scale: opened ? 1.04 : 1 }
              }
              transition={{ duration: 1, delay: opened ? 0.5 : 0, ease: EASE }}
            >
              <Monogram
                draw={opened}
                reduced={reduced}
                delay={0.85}
                className="h-24 w-24 sm:h-28 sm:w-28"
              />
              <p className="font-script text-lg text-maroon sm:text-xl">
                {couple.bride} &amp; {couple.groom}
              </p>
            </motion.div>

            {/* envelope front pocket */}
            <div
              className="absolute inset-0 z-20 rounded-lg border border-gold/60 bg-parchment"
              style={{
                // The notch left here is exactly the triangle the flap covers,
                // so the letter stays hidden until the flap lifts.
                clipPath: 'polygon(0 0, 50% 44%, 100% 0, 100% 100%, 0 100%)',
                backgroundImage:
                  'linear-gradient(160deg, rgba(253,248,239,0.9), rgba(239,224,198,1))',
              }}
            />

            {/* the flap */}
            <motion.div
              className={`absolute inset-x-0 top-0 h-[66%] origin-top rounded-t-lg border border-gold/60 bg-parchment backface-hidden ${
                flapBehind ? 'z-0' : 'z-30'
              }`}
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                backgroundImage:
                  'linear-gradient(180deg, rgba(246,236,217,1), rgba(231,203,110,0.55))',
              }}
              initial={false}
              animate={{ rotateX: opened && !reduced ? -172 : 0 }}
              transition={{ duration: 0.95, ease: EASE }}
            />

            {/* wax seal */}
            <motion.div
              className="absolute left-1/2 top-[58%] z-40 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/70 bg-maroon font-display text-lg font-semibold text-gold-light shadow-gold"
              initial={false}
              animate={
                opened
                  ? { scale: 0.2, opacity: 0, rotate: 40 }
                  : { scale: 1, opacity: 1, rotate: 0 }
              }
              transition={{ duration: 0.5, ease: EASE }}
            >
              {couple.monogram}
            </motion.div>
          </div>
        </div>

        <motion.span
          className="tap-target flex items-center justify-center rounded-full border border-maroon/25 px-6 py-2 font-body text-[0.72rem] uppercase tracking-[0.3em] text-maroon"
          initial={false}
          animate={
            opened
              ? { opacity: 0, y: 8 }
              : reduced
                ? { opacity: 1 }
                : { opacity: [0.55, 1, 0.55] }
          }
          transition={
            opened
              ? { duration: 0.3 }
              : { duration: 2.4, repeat: reduced ? 0 : Infinity, ease: 'easeInOut' }
          }
        >
          {reduced ? 'Enter' : 'Tap to open'}
        </motion.span>
      </motion.button>
    </motion.div>
  );
}
