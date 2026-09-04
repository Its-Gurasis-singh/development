import type { EventIconName } from '@/lib/wedding-data';

type SvgProps = { className?: string; stroke?: string };

/** Floral corner flourish — mirrored with CSS transforms at each corner. */
export function CornerFloral({ className = '', stroke = '#C9A227' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g stroke={stroke} strokeWidth="1.2" strokeLinecap="round" opacity="0.85">
        <path d="M4 4C4 62 26 108 84 140" />
        <path d="M4 4C62 4 108 26 140 84" />
        <path d="M18 30c22 4 34 16 40 38" />
        <path d="M30 18c4 22 16 34 38 40" />
        <path d="M62 96c14-6 26-2 34 10-14 6-26 2-34-10Z" />
        <path d="M96 62c-6 14-2 26 10 34 6-14 2-26-10-34Z" />
        <path d="M112 118c10-8 22-8 32 0-10 8-22 8-32 0Z" />
        <path d="M118 112c-8 10-8 22 0 32 8-10 8-22 0-32Z" />
      </g>
      <g fill={stroke} opacity="0.55">
        <circle cx="84" cy="84" r="3.2" />
        <circle cx="132" cy="132" r="2.4" />
        <circle cx="46" cy="46" r="2" />
      </g>
      <g stroke={stroke} strokeWidth="1" opacity="0.5">
        <path d="M150 40c8 10 8 22 0 32M40 150c10 8 22 8 32 0" />
      </g>
    </svg>
  );
}

/** Small gold rule with a centre diamond, used between sections. */
export function Divider({ className = '' }: SvgProps) {
  return (
    <svg
      viewBox="0 0 260 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6 12h96M158 12h96"
        stroke="#C9A227"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M112 12c6-2 12-2 18 0-6 2-12 2-18 0Z"
        fill="#C9A227"
        opacity="0.8"
      />
      <path d="M130 4l7 8-7 8-7-8 7-8Z" fill="#7A1B26" opacity="0.85" />
      <path
        d="M148 12c-6-2-12-2-18 0 6 2 12 2 18 0Z"
        fill="#C9A227"
        opacity="0.8"
      />
      <circle cx="102" cy="12" r="2" fill="#C9A227" />
      <circle cx="158" cy="12" r="2" fill="#C9A227" />
    </svg>
  );
}

export function Sunflower({ className = '' }: SvgProps) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <g transform="translate(32 32)">
        {petals.map((angle) => (
          <ellipse
            key={angle}
            cx="0"
            cy="-19"
            rx="4.6"
            ry="11"
            fill="currentColor"
            opacity="0.9"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle r="9" fill="#7A4A12" />
        <circle r="9" fill="none" stroke="#3B2418" strokeWidth="0.8" opacity="0.5" />
      </g>
    </svg>
  );
}

/** Nazar / evil-eye taveez. */
export function Nazar({ className = '' }: SvgProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <circle cx="32" cy="32" r="22" fill="#1F5FA8" />
      <circle cx="32" cy="32" r="14" fill="#FDF8EF" />
      <circle cx="32" cy="32" r="8" fill="#2E7FD1" />
      <circle cx="32" cy="32" r="3.6" fill="#0C1D3A" />
      <circle
        cx="32"
        cy="32"
        r="22"
        fill="none"
        stroke="#C9A227"
        strokeWidth="1.4"
        opacity="0.8"
      />
    </svg>
  );
}

/** Film clapperboard — a nod to how they met. */
export function Clapperboard({ className = '' }: SvgProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <rect x="8" y="26" width="48" height="26" rx="3" fill="#3B2418" />
      <g transform="rotate(-8 32 20)">
        <rect x="8" y="12" width="48" height="12" rx="2" fill="#3B2418" />
        <path
          d="M12 12l6 12M24 12l6 12M36 12l6 12M48 12l6 12"
          stroke="#FDF8EF"
          strokeWidth="3"
        />
      </g>
      <path
        d="M16 34h32M16 42h20"
        stroke="#C9A227"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

export function Dhol({ className = '' }: SvgProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <path
        d="M16 20h32c3 0 5 3 5 12s-2 12-5 12H16c-3 0-5-3-5-12s2-12 5-12Z"
        fill="currentColor"
        opacity="0.9"
      />
      <ellipse cx="16" cy="32" rx="5" ry="12" fill="#F6ECD9" />
      <ellipse cx="48" cy="32" rx="5" ry="12" fill="#EFE0C6" />
      <path
        d="M16 24l32 4M16 32l32 4M16 40l32-4"
        stroke="#C9A227"
        strokeWidth="1.2"
        opacity="0.9"
      />
    </svg>
  );
}

export function Sparkle({ className = '' }: SvgProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <path
        d="M32 6c2 14 10 22 24 26-14 4-22 12-24 26-2-14-10-22-24-26 14-4 22-12 24-26Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Rings({ className = '' }: SvgProps) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <circle
        cx="25"
        cy="36"
        r="15"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.4"
      />
      <circle
        cx="41"
        cy="36"
        r="15"
        fill="none"
        stroke="#C9A227"
        strokeWidth="3.4"
      />
      <path d="M41 10l4 8h-8l4-8Z" fill="#C9A227" />
    </svg>
  );
}

export function IkOnkar({ className = '' }: { className?: string }) {
  return (
    <span className={className} aria-label="Ik Onkar" role="img">
      ੴ
    </span>
  );
}

export function EventIcon({
  name,
  className = '',
}: {
  name: EventIconName;
  className?: string;
}) {
  switch (name) {
    case 'dhol':
      return <Dhol className={className} />;
    case 'sparkle':
      return <Sparkle className={className} />;
    case 'sunflower':
      return <Sunflower className={className} />;
    case 'ring':
      return <Rings className={className} />;
    case 'onkar':
    default:
      return (
        <span
          className={`${className} flex items-center justify-center text-[2.1em] leading-none`}
          aria-hidden="true"
        >
          ੴ
        </span>
      );
  }
}
