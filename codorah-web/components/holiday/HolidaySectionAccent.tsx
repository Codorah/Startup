'use client';

import ChristmasGarland from './ChristmasGarland';
import ChristmasTreeSvg from './ChristmasTreeSvg';
import { useHolidaySeason } from './useHolidaySeason';

interface HolidaySectionAccentProps {
  withTrees?: boolean;
  subtle?: boolean;
  label?: string;
}

/**
 * Tasteful garland divider (optionally flanked by mini sparkling Christmas trees)
 * placed between page sections during the holiday season.
 */
export default function HolidaySectionAccent({
  withTrees = false,
  subtle = false,
  label,
}: HolidaySectionAccentProps) {
  const isHoliday = useHolidaySeason();
  if (!isHoliday) return null;

  return (
    <div
      aria-hidden="true"
      className="relative max-w-7xl mx-auto px-6 lg:px-10 py-2 overflow-hidden select-none"
    >
      <div className="relative flex items-center justify-center">
        {withTrees && (
          <ChristmasTreeSvg
            className="hidden sm:block w-14 h-20 shrink-0 -mr-2 opacity-95 holiday-float"
            variant="emerald"
            showGifts={false}
          />
        )}
        <div className="relative flex-1">
          <ChristmasGarland subtle={subtle} />
          {label && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="px-3 py-0.5 rounded-full bg-white/95 border border-amber-200/80 shadow-sm text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-800">
                ✦ {label} ✦
              </span>
            </div>
          )}
        </div>
        {withTrees && (
          <ChristmasTreeSvg
            className="hidden sm:block w-14 h-20 shrink-0 -ml-2 opacity-95 holiday-float-delayed"
            variant="midnight"
            showGifts={false}
          />
        )}
      </div>
    </div>
  );
}
