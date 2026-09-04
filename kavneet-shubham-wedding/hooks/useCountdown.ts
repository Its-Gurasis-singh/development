'use client';

import { useEffect, useMemo, useState } from 'react';

export type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  /** false until the first client tick — render placeholders until then. */
  ready: boolean;
  isPast: boolean;
};

const EMPTY: Countdown = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  ready: false,
  isPast: false,
};

export function useCountdown(targetISO: string): Countdown {
  const target = useMemo(() => new Date(targetISO).getTime(), [targetISO]);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return useMemo(() => {
    if (now === null) return EMPTY;
    const diff = target - now;
    const clamped = Math.max(0, diff);
    const totalSeconds = Math.floor(clamped / 1000);
    return {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
      ready: true,
      isPast: diff <= 0,
    };
  }, [now, target]);
}
