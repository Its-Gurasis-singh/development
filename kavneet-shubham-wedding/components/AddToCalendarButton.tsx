'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { downloadICS } from '@/lib/ics';
import type { WeddingEvent } from '@/lib/wedding-data';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { cn } from '@/lib/utils';

type Props = {
  event: WeddingEvent;
  accent?: string;
  className?: string;
};

/** Generates the .ics entirely in the browser, then morphs into a tick. */
export function AddToCalendarButton({ event, accent = '#7A1B26', className }: Props) {
  const reduced = useReducedMotionPref();
  const [done, setDone] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const handleClick = (mouseEvent: MouseEvent<HTMLButtonElement>) => {
    // The card behind this button flips on click — don't take it with us.
    mouseEvent.stopPropagation();
    downloadICS(event);
    setDone(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setDone(false), 2600);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      aria-label={`Add ${event.name} to your calendar`}
      className={cn(
        'tap-target inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2',
        'font-body text-[0.68rem] uppercase tracking-[0.16em] transition-colors duration-300',
        className,
      )}
      style={{
        borderColor: `${accent}66`,
        color: done ? '#1F7A5A' : accent,
        backgroundColor: done ? 'rgba(31,122,90,0.08)' : 'transparent',
      }}
      whileHover={reduced ? undefined : { scale: 1.04, y: -1 }}
      whileTap={reduced ? undefined : { scale: 0.95 }}
    >
      <span className="relative flex h-4 w-4 items-center justify-center">
        <AnimatePresence initial={false} mode="wait">
          {done ? (
            <motion.svg
              key="tick"
              viewBox="0 0 24 24"
              fill="none"
              className="absolute h-4 w-4"
              initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: reduced ? 0 : 0.28 }}
            >
              <motion.path
                d="M4 12.5 9.5 18 20 6.5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reduced ? 0 : 0.4, ease: 'easeOut' }}
              />
            </motion.svg>
          ) : (
            <motion.svg
              key="calendar"
              viewBox="0 0 24 24"
              fill="none"
              className="absolute h-4 w-4"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: reduced ? 0 : 0.2 }}
            >
              <rect
                x="3"
                y="5"
                width="18"
                height="16"
                rx="3"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M3 10h18M8 3v4M16 3v4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </motion.svg>
          )}
        </AnimatePresence>
      </span>
      <span>{done ? 'Saved to calendar' : 'Add to calendar'}</span>
    </motion.button>
  );
}
