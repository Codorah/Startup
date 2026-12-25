'use client';

import { useEffect, useState } from 'react';
import { HOLIDAY_END_DATE, isHolidaySeason } from '@/lib/holiday';

/**
 * Client-side hook so holiday mode automatically turns off on Jan 2, 2027
 * even when the Next.js site is statically generated and cached.
 */
export function useHolidaySeason(): boolean {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const check = () => setActive(isHolidaySeason());
    check();

    // Schedule an exact timeout if expiration is within the next 24h,
    // plus a lightweight interval fallback.
    const msLeft = HOLIDAY_END_DATE.getTime() - Date.now();
    if (msLeft <= 0) return;

    const timer =
      msLeft <= 86_400_000
        ? window.setTimeout(() => setActive(false), msLeft + 50)
        : undefined;
    const interval = window.setInterval(check, 60_000);

    return () => {
      if (timer) window.clearTimeout(timer);
      window.clearInterval(interval);
    };
  }, []);

  return active;
}
