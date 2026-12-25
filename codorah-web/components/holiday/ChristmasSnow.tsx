'use client';

const FLAKES = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 23 + 3) % 99}%`,
  size: i % 5 === 0 ? 7 : 3 + (i % 3) * 1.5,
  delay: `${-(i * 0.9)}s`,
  duration: `${9 + (i % 7) * 1.8}s`,
  isGold: i % 6 === 0,
  opacity: i % 6 === 0 ? 0.65 : 0.45 + (i % 3) * 0.15,
}));

/**
 * Light ambient snowfall and golden sparkles across the site.
 * Pointer-events disabled so navigation and interactions are untouched.
 */
export default function ChristmasSnow() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-30 pointer-events-none overflow-hidden select-none"
    >
      {FLAKES.map((flake, i) => (
        <span
          key={i}
          className="absolute -top-6 rounded-full holiday-snowfall"
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.size,
            opacity: flake.opacity,
            backgroundColor: flake.isGold ? '#fbbf24' : '#cbd5e1',
            boxShadow: flake.isGold
              ? '0 0 10px rgba(251, 191, 36, 0.7)'
              : '0 0 6px rgba(148, 163, 184, 0.45)',
            animationDelay: flake.delay,
            animationDuration: flake.duration,
          }}
        />
      ))}
    </div>
  );
}
