'use client';

import { useRef } from 'react';
import { EventCard } from './EventCard';
import { SectionHeading } from './SectionHeading';
import { AmbientParticles } from './AmbientParticles';
import { events } from '@/lib/wedding-data';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useIsomorphicLayoutEffect } from '@/hooks/useIsomorphicLayoutEffect';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { cn } from '@/lib/utils';

/**
 * Five events on a thread that draws itself as you scroll (GSAP ScrollTrigger),
 * with each card entering on its own trigger.
 */
export function EventsTimeline() {
  const reduced = useReducedMotionPref();
  const scopeRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (reduced || !scopeRef.current) return;

    const scope = scopeRef.current;

    const context = gsap.context(() => {
      const path = pathRef.current;

      if (path) {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: scopeRef.current,
            start: 'top 68%',
            end: 'bottom 85%',
            scrub: 0.7,
          },
        });
      }

      scope.querySelectorAll<HTMLElement>('.event-row').forEach((row) => {
        const card = row.querySelector('.event-card');
        const node = row.querySelector('.thread-node');

        if (card) {
          gsap.from(card, {
            opacity: 0,
            y: 64,
            scale: 0.95,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 84%' },
          });
        }

        if (node) {
          gsap.from(node, {
            scale: 0,
            opacity: 0,
            duration: 0.55,
            delay: 0.1,
            ease: 'back.out(2.2)',
            scrollTrigger: { trigger: row, start: 'top 84%' },
          });
        }
      });
    }, scopeRef);

    // Fonts and images settle a beat after mount; re-measure so the thread lines up.
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      window.clearTimeout(refresh);
      context.revert();
    };
  }, [reduced]);

  return (
    <section
      id="events"
      className="snap-section relative overflow-hidden px-4 py-20 sm:px-6 sm:py-28"
    >
      <AmbientParticles variant="gold" count={10} />

      <SectionHeading
        eyebrow="Five days of it"
        title="The Celebrations"
        subtitle="Follow the thread — every card turns over to show you what to wear."
      />

      <div ref={scopeRef} className="relative mx-auto mt-14 max-w-5xl">
        {/* the drawn thread */}
        <svg
          className="pointer-events-none absolute inset-y-0 left-[14px] w-5 md:left-1/2 md:-translate-x-1/2"
          viewBox="0 0 20 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M10 0C2 120 18 240 10 360C2 480 18 600 10 720C2 840 18 930 10 1000"
            fill="none"
            stroke="#C9A227"
            strokeOpacity="0.25"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
          <path
            ref={pathRef}
            d="M10 0C2 120 18 240 10 360C2 480 18 600 10 720C2 840 18 930 10 1000"
            fill="none"
            stroke="#7A1B26"
            strokeWidth="2.4"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <ol className="relative space-y-10 md:space-y-16">
          {events.map((event, index) => {
            const right = index % 2 === 1;
            return (
              <li
                key={event.id}
                className="event-row relative grid grid-cols-1 md:grid-cols-2 md:gap-12"
              >
                {/* each event carries its own ambient signature */}
                <AmbientParticles variant={event.particles} count={7} />
                <span
                  className="thread-node absolute left-[14px] top-9 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full ring-4 ring-ivory md:left-1/2"
                  style={{ backgroundColor: event.accent }}
                  aria-hidden="true"
                />
                <div
                  className={cn(
                    'pl-9 md:pl-0',
                    right ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1',
                  )}
                >
                  <EventCard event={event} align={right ? 'right' : 'left'} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
