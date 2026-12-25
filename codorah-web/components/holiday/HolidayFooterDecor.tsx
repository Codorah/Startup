'use client';

import ChristmasGarland from './ChristmasGarland';
import ChristmasTreeSvg from './ChristmasTreeSvg';
import { useHolidaySeason } from './useHolidaySeason';

interface HolidayFooterDecorProps {
  locale: 'fr' | 'en';
}

/**
 * Festive garland strip and flanking sparkling Christmas trees decorating the footer.
 */
export default function HolidayFooterDecor({ locale }: HolidayFooterDecorProps) {
  const isHoliday = useHolidaySeason();
  if (!isHoliday) return null;

  return (
    <div aria-hidden="true" className="relative overflow-hidden select-none">
      <ChristmasGarland />
      <div className="max-w-7xl mx-auto px-6 lg:px-10 -mt-1 flex items-end justify-between gap-4">
        <ChristmasTreeSvg className="w-16 sm:w-20 h-auto opacity-90" variant="emerald" />
        <p className="pb-3 text-center text-xs sm:text-sm font-semibold text-emerald-900/80">
          {locale === 'en'
            ? '✦ Merry Christmas & Happy Holidays from the Codorah team ✦'
            : '✦ Joyeuses fêtes de fin d’année de toute l’équipe Codorah ✦'}
        </p>
        <ChristmasTreeSvg className="w-16 sm:w-20 h-auto opacity-90" variant="midnight" />
      </div>
    </div>
  );
}
