'use client';

import ChristmasTreeSvg from './ChristmasTreeSvg';
import { useHolidaySeason } from './useHolidaySeason';

/**
 * Decorative sparkling Christmas trees framing the Hero section
 * and a soft festive glow. Disappears automatically on Jan 1, 2027.
 */
export default function HolidayHeroDecor() {
  const isHoliday = useHolidaySeason();
  if (!isHoliday) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      {/* Subtle bottom-left sparkling tree */}
      <div className="hidden xl:block absolute bottom-4 left-4 z-10 opacity-90 holiday-float">
        <ChristmasTreeSvg className="w-28 h-auto drop-shadow-[0_10px_24px_rgba(16,185,129,0.25)]" variant="emerald" />
      </div>

      {/* Subtle bottom-right sparkling tree */}
      <div className="hidden xl:block absolute bottom-4 right-4 z-10 opacity-90 holiday-float-delayed">
        <ChristmasTreeSvg className="w-24 h-auto drop-shadow-[0_10px_24px_rgba(124,58,237,0.2)]" variant="frosted" />
      </div>

      {/* Subtle warm golden holiday aura behind hero */}
      <div
        className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[780px] h-[220px] rounded-full opacity-50"
        style={{
          background:
            'radial-gradient(ellipse, rgba(251, 191, 36, 0.14) 0%, rgba(16, 185, 129, 0.08) 45%, transparent 72%)',
          filter: 'blur(32px)',
        }}
      />
    </div>
  );
}
