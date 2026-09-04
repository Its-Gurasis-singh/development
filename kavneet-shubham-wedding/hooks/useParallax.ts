'use client';

import { useEffect } from 'react';
import { MotionValue, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { clamp } from '@/lib/utils';

export type Tilt = { x: MotionValue<number>; y: MotionValue<number> };

/**
 * Normalised (-1 .. 1) tilt driven by whichever input the device offers:
 *   desktop  -> pointer position
 *   mobile   -> device orientation, falling back to scroll position when the
 *               browser withholds motion events (iOS without permission).
 * Returns frozen zeros when motion is reduced.
 */
export function useTilt(disabled = false): Tilt {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 55, damping: 18, mass: 0.7 });
  const y = useSpring(rawY, { stiffness: 55, damping: 18, mass: 0.7 });

  useEffect(() => {
    if (disabled) {
      rawX.set(0);
      rawY.set(0);
      return;
    }

    const fine = window.matchMedia('(pointer: fine)').matches;

    if (fine) {
      const onPointerMove = (event: PointerEvent) => {
        rawX.set(clamp((event.clientX / window.innerWidth - 0.5) * 2, -1, 1));
        rawY.set(clamp((event.clientY / window.innerHeight - 0.5) * 2, -1, 1));
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      return () => window.removeEventListener('pointermove', onPointerMove);
    }

    let gotOrientation = false;
    const onOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma === null || event.beta === null) return;
      gotOrientation = true;
      rawX.set(clamp(event.gamma / 35, -1, 1));
      rawY.set(clamp((event.beta - 45) / 35, -1, 1));
    };
    const onScroll = () => {
      if (gotOrientation) return;
      const progress = window.scrollY / Math.max(1, window.innerHeight);
      rawY.set(clamp(progress * 2 - 0.4, -1, 1));
      rawX.set(clamp(Math.sin(progress * Math.PI), -1, 1) * 0.4);
    };

    window.addEventListener('deviceorientation', onOrientation);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('deviceorientation', onOrientation);
      window.removeEventListener('scroll', onScroll);
    };
  }, [disabled, rawX, rawY]);

  return { x, y };
}

/** Convenience: turn a tilt into pixel offsets for a decorative layer. */
export function useTiltOffset(tilt: Tilt, strengthX: number, strengthY = strengthX) {
  return {
    x: useTransform(tilt.x, (value) => value * strengthX),
    y: useTransform(tilt.y, (value) => value * strengthY),
  };
}
