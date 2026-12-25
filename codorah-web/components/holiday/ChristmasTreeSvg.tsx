'use client';

import { useId } from 'react';

interface ChristmasTreeSvgProps {
  className?: string;
  variant?: 'emerald' | 'midnight' | 'frosted';
  showGifts?: boolean;
}

/**
 * Modern sparkling Christmas tree (sapin pailleté) with layered pine tiers,
 * glittering tinsel garlands, glowing baubles, twinkling sparkles, and a radiant star.
 */
export default function ChristmasTreeSvg({
  className = 'w-40 h-52',
  variant = 'emerald',
  showGifts = true,
}: ChristmasTreeSvgProps) {
  const id = useId().replace(/:/g, '');

  const palettes = {
    emerald: {
      top: '#34d399',
      mid: '#059669',
      bot: '#064e3b',
      deep: '#022c22',
      glow: '#fde68a',
    },
    midnight: {
      top: '#6ee7b7',
      mid: '#047857',
      bot: '#0f766e',
      deep: '#134e4a',
      glow: '#f5d0fe',
    },
    frosted: {
      top: '#a7f3d0',
      mid: '#10b981',
      bot: '#065f46',
      deep: '#064e3b',
      glow: '#ffffff',
    },
  };

  const p = palettes[variant];

  return (
    <svg
      viewBox="0 0 200 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}-tier1`} x1="100" y1="30" x2="100" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.top} />
          <stop offset="100%" stopColor={p.mid} />
        </linearGradient>
        <linearGradient id={`${id}-tier2`} x1="100" y1="72" x2="100" y2="148" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.top} />
          <stop offset="65%" stopColor={p.mid} />
          <stop offset="100%" stopColor={p.bot} />
        </linearGradient>
        <linearGradient id={`${id}-tier3`} x1="100" y1="115" x2="100" y2="205" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.mid} />
          <stop offset="70%" stopColor={p.bot} />
          <stop offset="100%" stopColor={p.deep} />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#fef9c3" />
        </linearGradient>
        <radialGradient id={`${id}-starGlow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={p.glow} stopOpacity="0.95" />
          <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-trunk`} x1="88" y1="200" x2="112" y2="232" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <filter id={`${id}-softGlow`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Ambient ground shadow */}
      <ellipse cx="100" cy="238" rx="68" ry="11" fill="rgba(2, 44, 34, 0.22)" />

      {/* Trunk */}
      <rect x="88" y="198" width="24" height="38" rx="5" fill={`url(#${id}-trunk)`} />

      {/* Bottom tier */}
      <path
        d="M100 108 L172 204 Q138 214 100 214 Q62 214 28 204 Z"
        fill={`url(#${id}-tier3)`}
      />
      {/* Middle tier */}
      <path
        d="M100 66 L154 146 Q128 156 100 156 Q72 156 46 146 Z"
        fill={`url(#${id}-tier2)`}
      />
      {/* Top tier */}
      <path
        d="M100 28 L136 94 Q118 102 100 102 Q82 102 64 94 Z"
        fill={`url(#${id}-tier1)`}
      />

      {/* Snow / frost highlights on tier edges */}
      <path
        d="M66 92 Q84 100 100 99 Q116 100 134 92"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M49 144 Q74 154 100 153 Q126 154 151 144"
        stroke="rgba(255,255,255,0.52)"
        strokeWidth="3.6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M32 202 Q66 212 100 211 Q134 212 168 202"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Shimmering gold garlands (guirlandes) */}
      <path
        d="M78 72 Q100 88 126 78"
        stroke={`url(#${id}-gold)`}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeDasharray="1 5"
        className="holiday-twinkle-fast"
      />
      <path
        d="M59 124 Q102 146 143 118"
        stroke={`url(#${id}-gold)`}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeDasharray="1 6"
        className="holiday-twinkle"
      />
      <path
        d="M42 178 Q100 202 158 172"
        stroke={`url(#${id}-gold)`}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeDasharray="1 7"
        className="holiday-twinkle-slow"
      />

      {/* Continuous golden ribbon curve */}
      <path
        d="M64 118 Q104 136 140 108"
        stroke="rgba(253, 224, 71, 0.72)"
        strokeWidth="1.8"
        fill="none"
      />
      <path
        d="M44 172 Q102 194 156 164"
        stroke="rgba(253, 224, 71, 0.65)"
        strokeWidth="2"
        fill="none"
      />

      {/* Decorative Baubles (boules de Noël) */}
      <g filter={`url(#${id}-softGlow)`}>
        <circle cx="92" cy="70" r="5" fill="#fbbf24" className="holiday-twinkle" />
        <circle cx="114" cy="84" r="4.5" fill="#f43f5e" className="holiday-twinkle-fast" />
        <circle cx="76" cy="118" r="5.5" fill="#c084fc" className="holiday-twinkle-slow" />
        <circle cx="106" cy="128" r="6" fill="#f43f5e" className="holiday-twinkle" />
        <circle cx="130" cy="134" r="5" fill="#fde047" className="holiday-twinkle-fast" />
        <circle cx="60" cy="168" r="6.5" fill="#fde047" className="holiday-twinkle-slow" />
        <circle cx="88" cy="186" r="6" fill="#f43f5e" className="holiday-twinkle" />
        <circle cx="118" cy="178" r="6.5" fill="#a78bfa" className="holiday-twinkle-fast" />
        <circle cx="144" cy="192" r="5.5" fill="#fbbf24" className="holiday-twinkle" />
        <circle cx="48" cy="194" r="4.5" fill="#c084fc" className="holiday-twinkle-fast" />
      </g>

      {/* Specular dots on baubles */}
      <g fill="rgba(255,255,255,0.85)">
        <circle cx="90.5" cy="68.5" r="1.4" />
        <circle cx="112.5" cy="82.5" r="1.2" />
        <circle cx="74.5" cy="116.5" r="1.4" />
        <circle cx="104.5" cy="126.5" r="1.6" />
        <circle cx="58.5" cy="166.5" r="1.6" />
        <circle cx="116.5" cy="176.5" r="1.6" />
      </g>

      {/* Glittering sparkles (paillettes) */}
      <g fill="#fef9c3">
        <path
          d="M100 50 L102 55 L107 57 L102 59 L100 64 L98 59 L93 57 L98 55 Z"
          className="holiday-twinkle-fast"
        />
        <path
          d="M124 110 L125.5 113.5 L129 115 L125.5 116.5 L124 120 L122.5 116.5 L119 115 L122.5 113.5 Z"
          className="holiday-twinkle"
        />
        <path
          d="M68 148 L69.5 151.5 L73 153 L69.5 154.5 L68 158 L66.5 154.5 L63 153 L66.5 151.5 Z"
          className="holiday-twinkle-slow"
        />
        <path
          d="M138 158 L139.2 161 L142.2 162.2 L139.2 163.4 L138 166.4 L136.8 163.4 L133.8 162.2 L136.8 161 Z"
          className="holiday-twinkle-fast"
        />
        <path
          d="M84 152 L85 154.5 L87.5 155.5 L85 156.5 L84 159 L83 156.5 L80.5 155.5 L83 154.5 Z"
          className="holiday-twinkle"
        />
      </g>

      {/* Star topper */}
      <circle cx="100" cy="24" r="22" fill={`url(#${id}-starGlow)`} className="holiday-twinkle-slow" />
      <path
        d="M100 5 L104.7 16.2 L117 17.2 L107.6 25.1 L110.5 37 L100 30.6 L89.5 37 L92.4 25.1 L83 17.2 L95.3 16.2 Z"
        fill={`url(#${id}-gold)`}
        stroke="#fef9c3"
        strokeWidth="1"
        filter={`url(#${id}-softGlow)`}
      />

      {/* Gift boxes beneath tree */}
      {showGifts && (
        <g>
          {/* Left ruby gift */}
          <rect x="46" y="216" width="28" height="22" rx="4" fill="#e11d48" />
          <rect x="57" y="216" width="6" height="22" fill="#fde047" />
          <rect x="46" y="224" width="28" height="5" fill="#fde047" />
          <path d="M60 216 C54 209, 50 212, 57 216 M60 216 C66 209, 70 212, 63 216" stroke="#fde047" strokeWidth="2.2" fill="none" />

          {/* Right violet gift */}
          <rect x="122" y="212" width="32" height="26" rx="4" fill="#7c3aed" />
          <rect x="135" y="212" width="6" height="26" fill="#fef08a" />
          <rect x="122" y="222" width="32" height="5" fill="#fef08a" />
          <path d="M138 212 C131 205, 127 209, 135 212 M138 212 C145 205, 149 209, 141 212" stroke="#fef08a" strokeWidth="2.2" fill="none" />
        </g>
      )}
    </svg>
  );
}
