/**
 * Holiday mode configuration.
 * Automatically disables all Christmas decorations and the splash screen
 * starting January 1, 2027 at 00:00:00 local time.
 */
export const HOLIDAY_END_DATE = new Date(2027, 0, 1, 0, 0, 0);
export const HOLIDAY_SPLASH_STORAGE_KEY = 'codorah_christmas_splash_2026_seen';
export const HOLIDAY_REPLAY_EVENT = 'codorah:replay-holiday-splash';

export function isHolidaySeason(now: Date = new Date()): boolean {
  return now.getTime() < HOLIDAY_END_DATE.getTime();
}
