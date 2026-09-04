'use client';

import { motion } from 'framer-motion';
import { couple } from '@/lib/wedding-data';

type MonogramProps = {
  /** Run the stroke-draw animation (ignored when motion is reduced). */
  draw?: boolean;
  reduced?: boolean;
  className?: string;
  delay?: number;
};

const PETALS = Array.from({ length: 12 }, (_, i) => i * 30);

/**
 * The gold "KS" seal. Every ring and petal is a stroked path so the whole mark
 * can draw itself on with pathLength.
 */
export function Monogram({
  draw = false,
  reduced = false,
  className = '',
  delay = 0,
}: MonogramProps) {
  const animate = draw && !reduced;

  const stroke = (index: number, duration = 1.1) => ({
    initial: animate ? { pathLength: 0, opacity: 0 } : false,
    animate: { pathLength: 1, opacity: 1 },
    transition: {
      duration: animate ? duration : 0,
      delay: animate ? delay + index * 0.12 : 0,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  });

  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      className={className}
      role="img"
      aria-label={`${couple.brideFull} and ${couple.groomFull} monogram`}
    >
      <defs>
        <linearGradient id="monogram-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8E6F14" />
          <stop offset="35%" stopColor="#C9A227" />
          <stop offset="55%" stopColor="#F0DA98" />
          <stop offset="100%" stopColor="#8E6F14" />
        </linearGradient>
      </defs>

      <motion.circle
        cx="110"
        cy="110"
        r="102"
        stroke="url(#monogram-gold)"
        strokeWidth="1.6"
        {...stroke(0, 1.4)}
      />
      <motion.circle
        cx="110"
        cy="110"
        r="94"
        stroke="#7A1B26"
        strokeWidth="1"
        strokeDasharray="3 6"
        opacity="0.7"
        {...stroke(1, 1.2)}
      />
      <motion.circle
        cx="110"
        cy="110"
        r="72"
        stroke="url(#monogram-gold)"
        strokeWidth="1.2"
        {...stroke(2, 1)}
      />

      {PETALS.map((angle, index) => (
        <motion.path
          key={angle}
          d="M110 22c5 8 5 14 0 22-5-8-5-14 0-22Z"
          stroke="url(#monogram-gold)"
          strokeWidth="1.1"
          transform={`rotate(${angle} 110 110)`}
          {...stroke(3 + index * 0.12, 0.6)}
        />
      ))}

      {/* Ik Onkar at the crown of the seal */}
      <motion.text
        x="110"
        y="60"
        textAnchor="middle"
        fill="#7A1B26"
        style={{ fontSize: 20 }}
        initial={animate ? { opacity: 0, y: -6 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: delay + 1.5 }}
      >
        ੴ
      </motion.text>

      {/* KS */}
      <motion.text
        x="110"
        y="132"
        textAnchor="middle"
        fill="url(#monogram-gold)"
        className="font-display"
        style={{
          fontSize: 62,
          letterSpacing: '0.04em',
          fontWeight: 600,
          transformOrigin: '110px 112px',
        }}
        initial={animate ? { opacity: 0, scale: 0.82 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: delay + 1.25, ease: [0.22, 1, 0.36, 1] }}
      >
        {couple.monogram}
      </motion.text>

      <motion.path
        d="M78 152h64"
        stroke="url(#monogram-gold)"
        strokeWidth="1.2"
        strokeLinecap="round"
        {...stroke(6, 0.7)}
      />
      <motion.circle
        cx="110"
        cy="164"
        r="3"
        fill="#C9A227"
        initial={animate ? { opacity: 0, scale: 0 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: delay + 1.7 }}
      />
    </svg>
  );
}
