'use client';

import { useState, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import type { WeddingEvent } from '@/lib/wedding-data';
import { EventIcon } from './Ornaments';
import { AddToCalendarButton } from './AddToCalendarButton';
import { useFinePointer, useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { cn } from '@/lib/utils';

type Props = { event: WeddingEvent; align?: 'left' | 'right' };

export function EventCard({ event, align = 'left' }: Props) {
  const reduced = useReducedMotionPref();
  const fine = useFinePointer();
  const [flipped, setFlipped] = useState(false);

  const toggle = () => setFlipped((value) => !value);

  const onKeyDown = (keyEvent: KeyboardEvent<HTMLDivElement>) => {
    if (keyEvent.key === 'Enter' || keyEvent.key === ' ') {
      keyEvent.preventDefault();
      toggle();
    }
  };

  // The front face sizes the card; the back is absolutely positioned on top of it.
  const faceBase =
    'flex w-full flex-col justify-between gap-4 rounded-2xl border p-5 sm:p-6 text-left';

  return (
    <div
      className={cn(
        'event-card perspective w-full',
        align === 'right' ? 'md:text-right' : 'md:text-left',
      )}
    >
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${event.name}. ${flipped ? 'Showing dress code' : 'Activate to see the dress code'}`}
        onClick={toggle}
        onKeyDown={onKeyDown}
        onMouseEnter={fine && !reduced ? () => setFlipped(true) : undefined}
        onMouseLeave={fine && !reduced ? () => setFlipped(false) : undefined}
        className="preserve-3d relative cursor-pointer rounded-2xl outline-none"
        animate={
          reduced ? { rotateY: 0 } : { rotateY: flipped ? 180 : 0, scale: flipped ? 1.015 : 1 }
        }
        whileHover={reduced ? undefined : { y: -6 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{ boxShadow: flipped ? '0 28px 60px -20px rgba(90,16,25,0.5)' : undefined }}
      >
        {/* ---------- front ---------- */}
        <motion.div
          className={cn(
            faceBase,
            'min-h-[20rem] backface-hidden bg-ivory/95 shadow-card sm:min-h-[19rem]',
            reduced && flipped && 'pointer-events-none',
          )}
          style={{ borderColor: `${event.accent}44` }}
          animate={reduced ? { opacity: flipped ? 0 : 1 } : undefined}
          transition={{ duration: 0.25 }}
        >
          <div className="flex items-start gap-4">
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full"
              style={{ backgroundColor: event.accentSoft, color: event.accent }}
            >
              <EventIcon name={event.icon} className="h-8 w-8" />
            </span>
            <div className="min-w-0">
              <h3
                className="font-display text-2xl font-semibold sm:text-3xl"
                style={{ color: event.accent }}
              >
                {event.name}
              </h3>
              <p className="mt-1 font-body text-sm text-ink/70">{event.tagline}</p>
            </div>
          </div>

          <dl className="grid gap-1.5 font-body text-sm text-ink/85">
            <div className="flex flex-wrap items-baseline gap-x-2">
              <dt className="sr-only">Date</dt>
              <dd className="font-display text-lg text-maroon">
                {event.dayLabel}, {event.dateLabel}
              </dd>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <dt className="sr-only">Time</dt>
              <dd>{event.timeLabel}</dd>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <dt className="sr-only">Venue</dt>
              <dd className="text-ink/70">{event.venue}</dd>
            </div>
          </dl>

          <p
            className="font-body text-[0.66rem] uppercase tracking-[0.22em]"
            style={{ color: event.accent }}
          >
            {fine ? 'Hover' : 'Tap'} for the dress code ↻
          </p>
        </motion.div>

        {/* ---------- back ---------- */}
        <motion.div
          className={cn(
            faceBase,
            'absolute inset-0 h-full backface-hidden shadow-card',
            !reduced && '[transform:rotateY(180deg)]',
            reduced && !flipped && 'pointer-events-none',
          )}
          style={{
            borderColor: `${event.accent}66`,
            backgroundColor: event.accentSoft,
          }}
          animate={reduced ? { opacity: flipped ? 1 : 0 } : undefined}
          transition={{ duration: 0.25 }}
          aria-hidden={!flipped}
        >
          <div>
            <p
              className="font-body text-[0.62rem] uppercase tracking-[0.3em]"
              style={{ color: event.accent }}
            >
              Dress code
            </p>
            <h4
              className="mt-1 font-display text-3xl font-semibold"
              style={{ color: event.accent }}
            >
              {event.dressCode}
            </h4>
            <p className="mt-2 font-body text-sm text-ink/80">{event.dressNote}</p>
          </div>

          <ul className="flex flex-wrap items-center gap-3">
            {event.swatches.map((swatch) => (
              <li key={swatch.hex} className="flex items-center gap-2">
                <span
                  className="h-7 w-7 rounded-full border border-black/10 shadow-inner"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="font-body text-[0.7rem] text-ink/75">
                  {swatch.name}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <AddToCalendarButton event={event} accent={event.accent} />
            <span className="font-body text-[0.62rem] uppercase tracking-[0.22em] text-ink/50">
              {fine ? 'Move away' : 'Tap'} to flip back
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
