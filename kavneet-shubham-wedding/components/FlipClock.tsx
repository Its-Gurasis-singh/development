'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useCountdown } from '@/hooks/useCountdown';
import { cn } from '@/lib/utils';

type Props = { targetISO: string; reduced?: boolean; className?: string };

// Deliberately narrow on small screens: nine digit cards plus separators have
// to fit inside a 320px viewport without creating horizontal scroll.
const CARD =
  'h-[2.9rem] w-[1.65rem] leading-[2.9rem] sm:h-[4.2rem] sm:w-[2.9rem] sm:leading-[4.2rem]';
const INNER = 'h-[2.9rem] leading-[2.9rem] sm:h-[4.2rem] sm:leading-[4.2rem]';

function Face({ value, side }: { value: string; side: 'top' | 'bottom' }) {
  return (
    <div
      className={cn(
        'absolute inset-x-0 h-1/2 overflow-hidden bg-gradient-to-b',
        side === 'top'
          ? 'top-0 rounded-t-md from-maroon to-maroon-deep'
          : 'bottom-0 rounded-b-md from-maroon-deep to-[#4a0d14]',
      )}
    >
      <span
        className={cn(
          'block w-full text-center font-display text-xl font-semibold text-gold-light sm:text-4xl',
          INNER,
          side === 'bottom' && '-translate-y-1/2',
        )}
      >
        {value}
      </span>
    </div>
  );
}

function FlipDigit({ digit, reduced }: { digit: string; reduced: boolean }) {
  const [current, setCurrent] = useState(digit);
  const [previous, setPrevious] = useState(digit);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (digit === current) return;
    setPrevious(current);
    setCurrent(digit);
    if (reduced) return;
    setFlipping(true);
    const id = window.setTimeout(() => setFlipping(false), 620);
    return () => window.clearTimeout(id);
  }, [digit, current, reduced]);

  return (
    <div
      className={cn(
        'perspective relative select-none rounded-md shadow-card ring-1 ring-gold/40',
        CARD,
      )}
    >
      <Face value={current} side="top" />
      <Face value={flipping ? previous : current} side="bottom" />

      {flipping && (
        <>
          <motion.div
            className="absolute inset-x-0 top-0 z-20 h-1/2 origin-bottom backface-hidden"
            initial={{ rotateX: 0 }}
            animate={{ rotateX: -90 }}
            transition={{ duration: 0.3, ease: 'easeIn' }}
          >
            <Face value={previous} side="top" />
          </motion.div>
          <motion.div
            className="absolute inset-x-0 bottom-0 z-20 h-1/2 origin-top backface-hidden"
            initial={{ rotateX: 90 }}
            animate={{ rotateX: 0 }}
            transition={{ duration: 0.3, delay: 0.3, ease: 'easeOut' }}
          >
            <Face value={current} side="bottom" />
          </motion.div>
        </>
      )}

      {/* hinge */}
      <span className="pointer-events-none absolute inset-x-0 top-1/2 z-30 h-px -translate-y-1/2 bg-black/35" />
    </div>
  );
}

function Unit({
  value,
  label,
  pad,
  reduced,
}: {
  value: number;
  label: string;
  pad: number;
  reduced: boolean;
}) {
  const digits = String(Math.max(0, value)).padStart(pad, '0').split('');
  return (
    <div className="flex flex-col items-center gap-1.5 sm:gap-2">
      <div className="flex gap-[2px] sm:gap-1">
        {digits.map((digit, index) => (
          <FlipDigit key={`${label}-${index}`} digit={digit} reduced={reduced} />
        ))}
      </div>
      <span className="font-body text-[0.52rem] uppercase tracking-[0.2em] text-maroon/70 sm:text-[0.68rem] sm:tracking-[0.28em]">
        {label}
      </span>
    </div>
  );
}

export function FlipClock({ targetISO, reduced = false, className }: Props) {
  const { days, hours, minutes, seconds, isPast } = useCountdown(targetISO);

  if (isPast) {
    return (
      <p className={cn('font-script text-3xl text-maroon', className)}>
        Today is the day.
      </p>
    );
  }

  return (
    <div
      className={cn('flex w-full items-start justify-center gap-1 sm:gap-3', className)}
      role="timer"
      aria-live="off"
      aria-label={`${days} days, ${hours} hours, ${minutes} minutes and ${seconds} seconds until the wedding`}
    >
      <Unit value={days} label="Days" pad={3} reduced={reduced} />
      <span className="pt-3 font-display text-lg text-gold sm:pt-5 sm:text-2xl">:</span>
      <Unit value={hours} label="Hours" pad={2} reduced={reduced} />
      <span className="pt-3 font-display text-lg text-gold sm:pt-5 sm:text-2xl">:</span>
      <Unit value={minutes} label="Mins" pad={2} reduced={reduced} />
      <span className="pt-3 font-display text-lg text-gold sm:pt-5 sm:text-2xl">:</span>
      <Unit value={seconds} label="Secs" pad={2} reduced={reduced} />
    </div>
  );
}
