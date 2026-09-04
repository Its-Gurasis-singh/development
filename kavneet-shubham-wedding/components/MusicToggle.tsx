'use client';

import { motion } from 'framer-motion';
import { useAmbientAudio } from '@/hooks/useAmbientAudio';
import { useReducedMotionPref } from '@/hooks/useReducedMotionPref';

const BARS = [0, 1, 2, 3];

/**
 * Ambient music toggle. Uses /audio/ambient.mp3 when present and falls back to a
 * synthesised drone so the control is never a dead button.
 */
export function MusicToggle() {
  const { playing, toggle } = useAmbientAudio();
  const reduced = useReducedMotionPref();

  return (
    <motion.button
      type="button"
      onClick={() => void toggle()}
      aria-pressed={playing}
      aria-label={playing ? 'Turn the music off' : 'Turn the music on'}
      title={playing ? 'Music on' : 'Music off'}
      className="tap-target fixed right-3 top-3 z-[60] flex items-center justify-center rounded-full border border-gold/50 bg-ivory/90 shadow-card backdrop-blur sm:right-5 sm:top-5"
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      whileHover={reduced ? undefined : { scale: 1.08 }}
      whileTap={reduced ? undefined : { scale: 0.92 }}
    >
      <span className="flex h-5 w-5 items-end justify-center gap-[3px]" aria-hidden="true">
        {BARS.map((bar) => (
          <span
            key={bar}
            className={playing && !reduced ? 'eq-bar' : ''}
            style={{
              display: 'block',
              width: 3,
              height: playing ? '100%' : `${40 + bar * 12}%`,
              borderRadius: 2,
              background: playing ? '#7A1B26' : 'rgba(122,27,38,0.45)',
              transform: playing && !reduced ? undefined : 'scaleY(0.7)',
              transformOrigin: 'bottom',
              animationDelay: `${bar * 0.13}s`,
              animationDuration: `${0.7 + bar * 0.12}s`,
            }}
          />
        ))}
      </span>
    </motion.button>
  );
}
