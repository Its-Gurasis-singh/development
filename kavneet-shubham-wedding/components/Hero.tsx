'use client';

import { motion } from 'framer-motion';
import { FlipClock } from './FlipClock';
import { AmbientParticles } from './AmbientParticles';
import { Clapperboard, CornerFloral, Divider, Nazar, Sunflower } from './Ornaments';
import { couple, mainVenue } from '@/lib/wedding-data';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { useTilt, useTiltOffset } from '@/hooks/useParallax';
import { cn } from '@/lib/utils';

type Props = { revealed: boolean };

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

function LetterReveal({
  text,
  className,
  delay = 0,
  revealed,
  reduced,
}: {
  text: string;
  className?: string;
  delay?: number;
  revealed: boolean;
  reduced: boolean;
}) {
  return (
    <span className={cn('inline-flex', className)} aria-label={text}>
      {text.split('').map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          aria-hidden="true"
          className="inline-block will-change-transform"
          initial={
            reduced
              ? { opacity: 0 }
              : { opacity: 0, y: '0.5em', rotateX: -55, filter: 'blur(6px)' }
          }
          animate={
            revealed
              ? { opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }
              : undefined
          }
          transition={{
            duration: reduced ? 0.4 : 0.9,
            delay: delay + (reduced ? 0 : index * 0.055),
            ease: EASE,
          }}
        >
          {char}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero({ revealed }: Props) {
  const reduced = useReducedMotionPref();
  const tilt = useTilt(reduced);

  const slow = useTiltOffset(tilt, -14, -10);
  const mid = useTiltOffset(tilt, 24, 16);
  const fast = useTiltOffset(tilt, -38, -26);
  const drift = useTiltOffset(tilt, 18, -22);

  const fade = (delay: number) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 18 },
    animate: revealed ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section
      id="hero"
      className="snap-section relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-4 py-16 sm:px-6"
    >
      <AmbientParticles variant="gold" count={16} />

      {/* --- parallax florals --- */}
      <motion.div style={slow} className="pointer-events-none absolute inset-0">
        <CornerFloral className="absolute -left-6 -top-6 h-40 w-40 opacity-70 sm:h-56 sm:w-56" />
        <CornerFloral className="absolute -right-6 -top-6 h-40 w-40 -scale-x-100 opacity-70 sm:h-56 sm:w-56" />
        <CornerFloral className="absolute -bottom-6 -left-6 h-40 w-40 -scale-y-100 opacity-70 sm:h-56 sm:w-56" />
        <CornerFloral className="absolute -bottom-6 -right-6 h-40 w-40 -scale-100 opacity-70 sm:h-56 sm:w-56" />
      </motion.div>

      <motion.div
        style={mid}
        className="pointer-events-none absolute left-[6%] top-[22%] hidden text-gold sm:block"
      >
        <Sunflower className="float-slow h-14 w-14 opacity-80" />
      </motion.div>
      <motion.div
        style={fast}
        className="pointer-events-none absolute right-[8%] top-[30%] hidden sm:block"
      >
        <Nazar className="float-slow h-12 w-12 opacity-80" />
      </motion.div>
      <motion.div
        style={drift}
        className="pointer-events-none absolute bottom-[16%] left-[12%] hidden md:block"
      >
        <Clapperboard className="float-slow h-12 w-12 opacity-70" />
      </motion.div>
      <motion.div
        style={mid}
        className="pointer-events-none absolute bottom-[22%] right-[10%] text-gold sm:right-[14%]"
      >
        <Sunflower className="float-slow h-9 w-9 opacity-60 sm:h-12 sm:w-12" />
      </motion.div>

      {/* --- the invitation --- */}
      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center">
        <motion.p
          className="font-display text-2xl text-maroon sm:text-3xl"
          {...fade(0.1)}
        >
          {couple.blessing}
        </motion.p>

        <motion.p
          className="mt-4 max-w-md font-body text-[0.66rem] uppercase leading-relaxed tracking-[0.3em] text-ink/65 sm:text-xs sm:tracking-[0.36em]"
          {...fade(0.25)}
        >
          {couple.invitationLine}
        </motion.p>

        <h1 className="mt-6 flex flex-col items-center gap-1 font-display text-maroon sm:gap-2">
          <LetterReveal
            text={couple.bride}
            revealed={revealed}
            reduced={reduced}
            delay={0.45}
            className="text-[3rem] font-semibold leading-none sm:text-7xl lg:text-8xl"
          />
          <motion.span
            className="font-script text-3xl text-gold sm:text-5xl"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.7, rotate: -8 }}
            animate={revealed ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
            transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
          >
            and
          </motion.span>
          <LetterReveal
            text={couple.groom}
            revealed={revealed}
            reduced={reduced}
            delay={1.05}
            className="text-[3rem] font-semibold leading-none sm:text-7xl lg:text-8xl"
          />
        </h1>

        <motion.div {...fade(1.6)} className="w-full">
          <Divider className="mx-auto mt-6 h-5 w-56 sm:w-72" />
        </motion.div>

        <motion.p
          className="mt-4 font-display text-xl tracking-[0.22em] text-maroon sm:text-3xl"
          {...fade(1.7)}
        >
          {couple.weddingDateLabel}
        </motion.p>
        <motion.p
          className="mt-1 font-body text-[0.68rem] uppercase tracking-[0.28em] text-ink/60 sm:text-xs"
          {...fade(1.8)}
        >
          {couple.weddingDayLabel} · {mainVenue.addressLines[1]}
        </motion.p>

        <motion.div {...fade(1.95)} className="mt-8 w-full">
          <FlipClock targetISO={couple.weddingISO} reduced={reduced} />
        </motion.div>

        <motion.p
          className="shimmer-text mt-8 font-display text-lg font-semibold tracking-wide sm:text-2xl"
          {...fade(2.15)}
        >
          {couple.hashtag}
        </motion.p>
      </div>

      {/* --- scroll cue --- */}
      <motion.a
        href="#story"
        aria-label="Scroll to our story"
        className="tap-target absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 font-body text-[0.58rem] uppercase tracking-[0.3em] text-maroon/70"
        {...fade(2.4)}
      >
        <span>Scroll</span>
        <motion.span
          className="block h-8 w-px bg-gradient-to-b from-maroon/70 to-transparent"
          animate={reduced ? undefined : { scaleY: [0.4, 1, 0.4], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top' }}
        />
      </motion.a>
    </section>
  );
}
