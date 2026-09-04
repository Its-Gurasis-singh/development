'use client';

import { useRef, type PointerEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useFinePointer, useReducedMotionPref } from '@/hooks/useReducedMotionPref';
import { clamp, cn } from '@/lib/utils';

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  /** Maximum pixels the button drifts toward the cursor. */
  strength?: number;
  ariaLabel?: string;
  target?: string;
  rel?: string;
};

/**
 * A button that leans toward the cursor on pointer-capable devices.
 * Touch devices and reduced-motion visitors get a plain, perfectly normal button.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  className,
  strength = 14,
  ariaLabel,
  target,
  rel,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const setRef = (node: HTMLElement | null) => {
    ref.current = node;
  };
  const reduced = useReducedMotionPref();
  const fine = useFinePointer();
  const magnetic = fine && !reduced;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.5 });

  const handleMove = (event: PointerEvent<HTMLElement>) => {
    if (!magnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    rawX.set(clamp(dx * 0.35, -strength, strength));
    rawY.set(clamp(dy * 0.45, -strength, strength));
  };

  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const shared = {
    className: cn(
      'tap-target relative inline-flex items-center justify-center gap-2 rounded-full',
      'px-7 py-3.5 font-body text-sm uppercase tracking-[0.2em]',
      'transition-shadow duration-300 will-change-transform',
      className,
    ),
    style: { x, y },
    onPointerMove: handleMove,
    onPointerLeave: reset,
    onBlur: reset,
    whileHover: reduced ? undefined : { scale: 1.04 },
    whileTap: reduced ? undefined : { scale: 0.96 },
    'aria-label': ariaLabel,
  };

  if (href) {
    return (
      <motion.a
        {...shared}
        ref={setRef}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      {...shared}
      ref={setRef}
      type="button"
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
}
