'use client';

interface ChristmasGarlandProps {
  className?: string;
  fixedTop?: boolean;
  subtle?: boolean;
}

const BULBS = [
  { x: 40, y: 20, color: '#fbbf24', delay: '0s' },
  { x: 110, y: 31, color: '#f43f5e', delay: '0.5s' },
  { x: 185, y: 22, color: '#34d399', delay: '1.1s' },
  { x: 260, y: 30, color: '#a78bfa', delay: '0.3s' },
  { x: 335, y: 21, color: '#fde047', delay: '0.8s' },
  { x: 410, y: 32, color: '#fb7185', delay: '1.4s' },
  { x: 485, y: 22, color: '#fbbf24', delay: '0.2s' },
  { x: 560, y: 30, color: '#34d399', delay: '0.9s' },
  { x: 635, y: 20, color: '#c084fc', delay: '0.6s' },
  { x: 710, y: 31, color: '#f43f5e', delay: '1.2s' },
  { x: 785, y: 22, color: '#fde047', delay: '0.4s' },
  { x: 860, y: 30, color: '#34d399', delay: '1.0s' },
  { x: 935, y: 21, color: '#a78bfa', delay: '0.7s' },
  { x: 1010, y: 31, color: '#fbbf24', delay: '1.3s' },
  { x: 1085, y: 22, color: '#f43f5e', delay: '0.1s' },
  { x: 1160, y: 29, color: '#fde047', delay: '0.85s' },
];

/**
 * Draped pine-and-fairy-light garland (guirlande lumineuse de Noël).
 */
export default function ChristmasGarland({
  className = '',
  fixedTop = false,
  subtle = false,
}: ChristmasGarlandProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden select-none ${
        fixedTop ? 'fixed top-0 left-0 right-0 z-50 h-11 sm:h-12' : 'w-full h-11 sm:h-12'
      } ${className}`}
    >
      <svg
        viewBox="0 0 1200 52"
        preserveAspectRatio="none"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle evergreen swag backdrop */}
        {!subtle && (
          <path
            d="M0 0 Q100 32 200 10 Q300 34 400 10 Q500 34 600 10 Q700 34 800 10 Q900 34 1000 10 Q1100 34 1200 0 L1200 0 L0 0 Z"
            fill="rgba(6, 78, 59, 0.14)"
          />
        )}

        {/* Garland wire */}
        <path
          d="M0 8 Q75 34 150 14 Q225 36 300 14 Q375 36 450 14 Q525 36 600 14 Q675 36 750 14 Q825 36 900 14 Q975 36 1050 14 Q1125 36 1200 8"
          stroke={subtle ? 'rgba(124, 58, 237, 0.35)' : 'rgba(6, 95, 70, 0.65)'}
          strokeWidth={subtle ? '1.8' : '3'}
          strokeLinecap="round"
        />

        {/* Thin golden tinsel strand */}
        <path
          d="M0 10 Q75 37 150 16 Q225 39 300 16 Q375 39 450 16 Q525 39 600 16 Q675 39 750 16 Q825 39 900 16 Q975 39 1050 16 Q1125 39 1200 10"
          stroke="rgba(251, 191, 36, 0.65)"
          strokeWidth="1.2"
          strokeDasharray="3 5"
        />

        {/* Glowing bulbs */}
        {BULBS.map((b, i) => (
          <g
            key={i}
            className="holiday-bulb"
            style={{ animationDelay: b.delay }}
          >
            {/* Outer warm halo */}
            <circle cx={b.x} cy={b.y + 4} r="9" fill={b.color} opacity="0.22" />
            {/* Socket */}
            <rect x={b.x - 2} y={b.y - 4} width="4" height="4" rx="1" fill="#064e3b" />
            {/* Bulb body */}
            <ellipse cx={b.x} cy={b.y + 3.5} rx="3.4" ry="4.8" fill={b.color} />
            {/* Highlight */}
            <circle cx={b.x - 1} cy={b.y + 2} r="1.1" fill="rgba(255,255,255,0.9)" />
          </g>
        ))}
      </svg>
    </div>
  );
}
