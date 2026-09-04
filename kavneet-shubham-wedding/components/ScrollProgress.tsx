'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { sections } from '@/lib/wedding-data';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { cn } from '@/lib/utils';

/**
 * The garland: a vertical thread down the right edge on desktop that fills as
 * you scroll, plus a slim bar on phones. Section beads double as navigation.
 */
export function ScrollProgress() {
  const reduced = useReducedMotionPref();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });
  const beadTop = useTransform(progress, (value) => `${value * 100}%`);
  const [activeId, setActiveId] = useState<string>(sections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: [0.1, 0.5, 0.9] },
    );

    sections.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* phones: a hairline at the top of the viewport */}
      <motion.div
        className="fixed inset-x-0 top-0 z-[55] h-[3px] origin-left bg-gradient-to-r from-gold via-maroon to-gold md:hidden"
        style={{ scaleX: reduced ? scrollYProgress : progress }}
        aria-hidden="true"
      />

      {/* desktop: the garland */}
      <nav
        className="fixed right-5 top-1/2 z-[55] hidden -translate-y-1/2 md:block"
        aria-label="Section navigation"
      >
        <div className="relative flex h-[46vh] w-6 justify-center">
          <span className="absolute inset-y-0 w-px bg-gold/30" aria-hidden="true" />
          <motion.span
            className="absolute inset-y-0 w-px origin-top bg-gradient-to-b from-gold via-maroon to-maroon-deep"
            style={{ scaleY: progress }}
            aria-hidden="true"
          />
          {!reduced && (
            <motion.span
              className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-gold"
              style={{ top: beadTop }}
              aria-hidden="true"
            />
          )}

          <ul className="absolute inset-y-0 -right-1 flex flex-col justify-between">
            {sections.map((section) => {
              const active = activeId === section.id;
              return (
                <li key={section.id} className="group relative flex items-center">
                  <a
                    href={`#${section.id}`}
                    aria-label={section.label}
                    aria-current={active ? 'true' : undefined}
                    className="flex h-6 w-6 items-center justify-center"
                  >
                    <span
                      className={cn(
                        'block rounded-full transition-all duration-300',
                        active
                          ? 'h-3 w-3 bg-maroon ring-4 ring-maroon/15'
                          : 'h-2 w-2 bg-gold/70 group-hover:bg-maroon',
                      )}
                    />
                  </a>
                  <span className="pointer-events-none absolute right-8 whitespace-nowrap rounded-full bg-ivory/95 px-3 py-1 font-body text-[0.6rem] uppercase tracking-[0.2em] text-maroon opacity-0 shadow-card transition-opacity duration-200 group-hover:opacity-100">
                    {section.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </>
  );
}
