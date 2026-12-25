'use client';

import { useEffect, useState } from 'react';
import { Snowflake, Sparkles } from 'lucide-react';
import { HOLIDAY_REPLAY_EVENT } from '@/lib/holiday';
import { useHolidaySeason } from './useHolidaySeason';
import ChristmasSplash from './ChristmasSplash';
import ChristmasGarland from './ChristmasGarland';
import ChristmasSnow from './ChristmasSnow';

interface ChristmasExperienceProps {
  locale: 'fr' | 'en';
}

export default function ChristmasExperience({ locale }: ChristmasExperienceProps) {
  const isHoliday = useHolidaySeason();
  const [snowEnabled, setSnowEnabled] = useState(true);

  useEffect(() => {
    if (isHoliday) {
      document.documentElement.setAttribute('data-holiday', 'christmas');
    } else {
      document.documentElement.removeAttribute('data-holiday');
    }
    return () => {
      document.documentElement.removeAttribute('data-holiday');
    };
  }, [isHoliday]);

  if (!isHoliday) return null;

  const replaySplash = () => {
    window.dispatchEvent(new Event(HOLIDAY_REPLAY_EVENT));
  };

  return (
    <>
      <ChristmasSplash locale={locale} />
      <ChristmasGarland fixedTop />
      {snowEnabled && <ChristmasSnow />}

      {/* Subtle floating festive pill in bottom-left corner */}
      <div className="fixed bottom-5 left-5 z-40 flex items-center gap-1.5 p-1 rounded-full bg-white/90 backdrop-blur-md border border-emerald-200/80 shadow-lg shadow-emerald-900/10">
        <button
          type="button"
          onClick={replaySplash}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-emerald-900 hover:bg-emerald-50 transition-colors cursor-pointer"
          title={locale === 'en' ? 'Replay holiday greeting' : 'Revoir le message de Noël'}
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span className="hidden sm:inline">
            {locale === 'en' ? 'Happy Holidays' : 'Joyeuses fêtes'}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setSnowEnabled((prev) => !prev)}
          aria-pressed={snowEnabled}
          aria-label={locale === 'en' ? 'Toggle snow effect' : 'Activer/désactiver la neige'}
          title={locale === 'en' ? 'Toggle snow' : 'Neige'}
          className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            snowEnabled
              ? 'bg-emerald-600 text-white'
              : 'text-slate-500 hover:bg-slate-100'
          }`}
        >
          <Snowflake className="w-3.5 h-3.5" />
        </button>
      </div>
    </>
  );
}
