'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { Sparkles, ArrowRight, X } from 'lucide-react';
import ChristmasTreeSvg from './ChristmasTreeSvg';
import ChristmasGarland from './ChristmasGarland';
import {
  HOLIDAY_SPLASH_STORAGE_KEY,
  HOLIDAY_REPLAY_EVENT,
} from '@/lib/holiday';
import { useHolidaySeason } from './useHolidaySeason';

interface ChristmasSplashProps {
  locale: 'fr' | 'en';
}

const SPARKLES = Array.from({ length: 28 }, (_, i) => ({
  left: `${(i * 37 + 7) % 100}%`,
  top: `${(i * 53 + 11) % 100}%`,
  size: i % 3 === 0 ? 6 : i % 2 === 0 ? 4 : 3,
  delay: `${(i * 0.27) % 4}s`,
  duration: `${2.2 + (i % 5) * 0.6}s`,
  color:
    i % 4 === 0
      ? '#fde047'
      : i % 4 === 1
        ? '#f5d0fe'
        : i % 4 === 2
          ? '#a7f3d0'
          : '#ffffff',
}));

const SNOWFLAKES = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 19 + 5) % 98}%`,
  size: 4 + (i % 4) * 2.5,
  delay: `${-(i * 0.6)}s`,
  duration: `${6 + (i % 6) * 1.4}s`,
  opacity: 0.35 + (i % 4) * 0.15,
}));

export default function ChristmasSplash({ locale }: ChristmasSplashProps) {
  const isHoliday = useHolidaySeason();
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const autoCloseRef = useRef<number | null>(null);
  const removeRef = useRef<number | null>(null);

  const dismiss = useCallback(() => {
    setClosing((prev) => {
      if (prev) return prev;
      return true;
    });
    if (autoCloseRef.current) window.clearTimeout(autoCloseRef.current);
    try {
      window.sessionStorage.setItem(HOLIDAY_SPLASH_STORAGE_KEY, '1');
    } catch {
      // Ignore storage restrictions
    }
    removeRef.current = window.setTimeout(() => {
      setVisible(false);
      setClosing(false);
    }, 650);
  }, []);

  const openSplash = useCallback(() => {
    if (removeRef.current) window.clearTimeout(removeRef.current);
    if (autoCloseRef.current) window.clearTimeout(autoCloseRef.current);
    setClosing(false);
    setVisible(true);
    autoCloseRef.current = window.setTimeout(() => {
      dismiss();
    }, 7500);
  }, [dismiss]);

  useEffect(() => {
    if (!isHoliday) return;

    let seen = false;
    try {
      seen = window.sessionStorage.getItem(HOLIDAY_SPLASH_STORAGE_KEY) === '1';
    } catch {
      seen = false;
    }

    if (!seen) {
      openSplash();
    }

    const onReplay = () => openSplash();
    window.addEventListener(HOLIDAY_REPLAY_EVENT, onReplay);

    return () => {
      window.removeEventListener(HOLIDAY_REPLAY_EVENT, onReplay);
      if (autoCloseRef.current) window.clearTimeout(autoCloseRef.current);
      if (removeRef.current) window.clearTimeout(removeRef.current);
    };
  }, [isHoliday, openSplash]);

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') dismiss();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, dismiss]);

  if (!isHoliday || !visible) return null;

  const copy =
    locale === 'en'
      ? {
          badge: "Season's Greetings · Happy Holidays",
          welcome: 'Welcome to Codorah',
          subtitle:
            'Wishing you warm end-of-year celebrations, sparkling moments, and an inspiring year ahead.',
          cta: 'Enter the site',
          close: 'Close welcome screen',
        }
      : {
          badge: 'Joyeuses fêtes de fin d’année',
          welcome: 'Bienvenue à codorah',
          subtitle:
            'Toute notre équipe vous souhaite de merveilleuses fêtes de fin d’année, remplies de magie, de succès et de beaux projets.',
          cta: 'Entrer sur le site',
          close: 'Fermer l’écran de bienvenue',
        };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.welcome}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden px-6 py-10 transition-all duration-700 ${
        closing ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      style={{
        background:
          'radial-gradient(circle at 20% 20%, rgba(124, 58, 237, 0.32) 0%, transparent 45%), radial-gradient(circle at 80% 25%, rgba(16, 185, 129, 0.28) 0%, transparent 48%), radial-gradient(circle at 50% 85%, rgba(245, 158, 11, 0.22) 0%, transparent 50%), linear-gradient(155deg, #070b18 0%, #10192b 48%, #1d1038 100%)',
      }}
    >
      {/* Top festive garland */}
      <div className="absolute top-0 left-0 right-0 z-20">
        <ChristmasGarland />
      </div>

      {/* Close button */}
      <button
        type="button"
        onClick={dismiss}
        aria-label={copy.close}
        className="absolute top-12 right-5 sm:right-8 z-30 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Ambient twinkling glitter particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {SPARKLES.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full holiday-sparkle"
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              backgroundColor: s.color,
              boxShadow: `0 0 ${s.size * 2.5}px ${s.color}`,
              animationDelay: s.delay,
              animationDuration: s.duration,
            }}
          />
        ))}
      </div>

      {/* Gently falling snow inside splash */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {SNOWFLAKES.map((f, i) => (
          <span
            key={i}
            className="absolute -top-6 rounded-full bg-white holiday-snowfall"
            style={{
              left: f.left,
              width: f.size,
              height: f.size,
              opacity: f.opacity,
              animationDelay: f.delay,
              animationDuration: f.duration,
              boxShadow: '0 0 8px rgba(255,255,255,0.8)',
            }}
          />
        ))}
      </div>

      {/* Decorative sparkling Christmas trees flanking on desktop */}
      <div
        className="hidden md:block absolute -bottom-2 left-[3%] lg:left-[7%] z-10 pointer-events-none holiday-float"
        aria-hidden="true"
      >
        <ChristmasTreeSvg className="w-44 lg:w-60 h-auto drop-shadow-[0_12px_36px_rgba(16,185,129,0.35)]" variant="emerald" />
      </div>
      <div
        className="hidden md:block absolute -bottom-2 right-[3%] lg:right-[7%] z-10 pointer-events-none holiday-float-delayed"
        aria-hidden="true"
      >
        <ChristmasTreeSvg className="w-44 lg:w-60 h-auto drop-shadow-[0_12px_36px_rgba(245,158,11,0.3)]" variant="midnight" />
      </div>

      {/* Main frosted modern card */}
      <div className="relative z-20 max-w-3xl w-full text-center flex flex-col items-center gap-6 sm:gap-7">
        {/* Mobile flanking mini trees */}
        <div className="flex md:hidden items-end justify-center gap-3 -mb-2" aria-hidden="true">
          <ChristmasTreeSvg className="w-20 h-auto" variant="emerald" showGifts={false} />
          <ChristmasTreeSvg className="w-24 h-auto" variant="frosted" />
          <ChristmasTreeSvg className="w-20 h-auto" variant="midnight" showGifts={false} />
        </div>

        {/* Festive badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-amber-300/35 text-amber-200 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] shadow-lg shadow-amber-500/10 holiday-fade-up">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{copy.badge}</span>
          <Sparkles className="w-4 h-4 text-amber-300" />
        </div>

        {/* Large modern headline */}
        <h2
          className="font-[family-name:var(--font-jakarta)] text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.04] holiday-shimmer-text holiday-fade-up"
          style={{ animationDelay: '0.12s' }}
        >
          {copy.welcome}
        </h2>

        {/* Ornament divider */}
        <div className="flex items-center gap-3 text-amber-300/90 holiday-fade-up" style={{ animationDelay: '0.2s' }} aria-hidden="true">
          <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-amber-300/70" />
          <span className="text-lg leading-none">✦</span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400 shadow-[0_0_12px_#fb7185]" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-300 shadow-[0_0_12px_#fde047]" />
          <span className="text-lg leading-none">✦</span>
          <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-amber-300/70" />
        </div>

        {/* Subtitle */}
        <p
          className="text-base sm:text-lg lg:text-xl text-slate-200/90 max-w-xl leading-relaxed holiday-fade-up"
          style={{ animationDelay: '0.26s' }}
        >
          {copy.subtitle}
        </p>

        {/* CTA Button */}
        <div className="pt-2 holiday-fade-up" style={{ animationDelay: '0.35s' }}>
          <button
            type="button"
            onClick={dismiss}
            className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 text-slate-950 font-extrabold text-sm sm:text-base shadow-[0_12px_40px_rgba(251,191,36,0.38)] hover:scale-[1.03] active:scale-[0.98] transition-transform cursor-pointer"
          >
            <span>{copy.cta}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Auto-dismiss progress bar */}
        <div className="w-48 h-1 rounded-full bg-white/15 overflow-hidden mt-2" aria-hidden="true">
          <div className="h-full bg-gradient-to-r from-emerald-400 via-amber-300 to-violet-400 holiday-splash-progress" />
        </div>
      </div>

      {/* Subtle bottom snowy floor curve */}
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 right-0 w-full h-12 sm:h-16 pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M0 45 Q240 12 480 42 Q720 70 960 36 Q1200 10 1440 40 L1440 80 L0 80 Z"
          fill="rgba(255,255,255,0.09)"
        />
      </svg>
    </div>
  );
}
