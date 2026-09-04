'use client';

import { useMemo, type ReactElement } from 'react';
import { motion } from 'framer-motion';
import type { ParticleVariant } from '@/lib/wedding-data';
import { useMounted, useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { hashString, seededRandom } from '@/lib/utils';

type Props = {
  variant: ParticleVariant;
  count?: number;
  className?: string;
};

type Particle = {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  fall: number;
  spin: number;
  opacity: number;
};

const SHAPES: Record<ParticleVariant, (size: number) => ReactElement> = {
  petal: (size) => (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        d="M12 1c5 5 7 9 7 13a7 7 0 0 1-14 0c0-4 2-8 7-13Z"
        fill="#E9A11B"
        opacity="0.75"
      />
    </svg>
  ),
  sparkle: (size) => (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        d="M12 0c1 7 4 11 12 12-8 1-11 5-12 12-1-7-4-11-12-12C8 11 11 7 12 0Z"
        fill="#E7CB6E"
        opacity="0.85"
      />
    </svg>
  ),
  gold: (size) => (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <circle cx="12" cy="12" r="7" fill="#C9A227" opacity="0.6" />
    </svg>
  ),
  lotus: (size) => (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <ellipse cx="12" cy="12" rx="10" ry="5" fill="#E3B7C6" opacity="0.55" />
      <ellipse cx="12" cy="12" rx="5" ry="10" fill="#FDF8EF" opacity="0.4" />
    </svg>
  ),
  dhol: (size) => (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="9"
        fill="none"
        stroke="#4B3B96"
        strokeWidth="2"
        opacity="0.5"
      />
    </svg>
  ),
};

function build(variant: ParticleVariant, count: number): Particle[] {
  const random = seededRandom(hashString(variant));
  return Array.from({ length: count }, (_, id) => ({
    id,
    left: random() * 100,
    top: random() * 100,
    size: 8 + random() * (variant === 'dhol' ? 26 : 16),
    delay: random() * 6,
    duration: 7 + random() * 9,
    drift: (random() - 0.5) * 70,
    fall: variant === 'petal' ? 90 + random() * 160 : (random() - 0.5) * 90,
    spin: (random() - 0.5) * 320,
    opacity: 0.35 + random() * 0.45,
  }));
}

/**
 * Per-section ambient motion. Purely decorative: it renders nothing at all when
 * the visitor prefers reduced motion, and never intercepts pointer events.
 */
export function AmbientParticles({ variant, count = 14, className = '' }: Props) {
  const reduced = useReducedMotionPref();
  const mounted = useMounted();

  const particles = useMemo(() => {
    if (typeof window === 'undefined') return [];
    const scaled = window.innerWidth < 640 ? Math.round(count * 0.55) : count;
    return build(variant, scaled);
  }, [variant, count]);

  if (reduced || !mounted) return null;

  const isBeat = variant === 'dhol';

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute block will-change-transform"
          style={{ left: `${particle.left}%`, top: `${particle.top}%` }}
          initial={{ opacity: 0, scale: isBeat ? 0.6 : 1 }}
          animate={
            isBeat
              ? {
                  opacity: [0, particle.opacity, 0],
                  scale: [0.6, 1.5, 0.6],
                }
              : {
                  opacity: [0, particle.opacity, particle.opacity, 0],
                  x: [0, particle.drift, particle.drift * 0.4, 0],
                  y: [0, particle.fall * 0.5, particle.fall],
                  rotate: [0, particle.spin],
                }
          }
          transition={{
            duration: isBeat ? 1.8 : particle.duration,
            delay: isBeat ? (particle.id % 4) * 0.3 : particle.delay,
            repeat: Infinity,
            repeatDelay: isBeat ? 0.4 : 0,
            ease: isBeat ? 'easeOut' : 'easeInOut',
          }}
        >
          {SHAPES[variant](particle.size)}
        </motion.span>
      ))}
    </div>
  );
}
