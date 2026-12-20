import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import { Lang } from '../data/brandData';

interface LogoProps {
  className?: string;
  inkColor?: string;
  circleColor?: string;
  showCircle?: boolean;
}

/**
 * Hand-lettered SVG recreation of the approved GreenWich Final B logotype ("گرینویچ")
 * with the strategic yellow circle framing the terminal "چ" on the far left.
 */
export const GreenwichLogo: React.FC<LogoProps> = ({
  className = 'w-64 h-auto',
  inkColor = '#111111',
  circleColor = '#FFD400',
  showCircle = true,
}) => {
  return (
    <svg
      viewBox="0 0 360 155"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="گرینویچ | GreenWich Logo Final B"
    >
      {/* Strategic Left Yellow Circle framing the "چ" character */}
      {showCircle && <circle cx="88" cy="84" r="56" fill={circleColor} />}

      {/* Letter چ (far left - chubby-cheek character icon) */}
      <g stroke={inkColor} strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Top wave of چ */}
        <path d="M58 58 C68 48, 86 48, 102 52 C88 64, 62 76, 56 96 C52 112, 68 126, 94 123 C110 121, 120 113, 126 105" />
        {/* Three playful dots of چ arranged like a rosy chubby cheek expression */}
        <circle cx="84" cy="84" r="4.2" fill={inkColor} stroke="none" />
        <circle cx="98" cy="88" r="4.2" fill={inkColor} stroke="none" />
        <circle cx="90" cy="99" r="4.2" fill={inkColor} stroke="none" />
      </g>

      {/* Connecting ی + و sweeping right-to-left into the character */}
      <g stroke={inkColor} strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round">
        {/* ی connector + و loop */}
        <path d="M196 86 C182 94, 166 97, 152 96 C140 95, 134 86, 141 79 C148 72, 160 77, 157 89 C154 102, 142 114, 129 120" />
        {/* Two dots under ی (between ن and و) */}
        <circle cx="176" cy="110" r="4" fill={inkColor} stroke="none" />
        <circle cx="189" cy="108" r="4" fill={inkColor} stroke="none" />
      </g>

      {/* ن + ی + ر flowing freehand strokes */}
      <g stroke={inkColor} strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round">
        {/* ن bowl + connector */}
        <path d="M226 78 C222 92, 210 96, 196 86" />
        {/* Dot of ن */}
        <circle cx="212" cy="68" r="4.2" fill={inkColor} stroke="none" />

        {/* ر sweeping tail */}
        <path d="M256 76 C252 96, 240 112, 224 121" />
        {/* Two playful dots of first ی */}
        <circle cx="242" cy="109" r="3.8" fill={inkColor} stroke="none" />
        <circle cx="255" cy="104" r="3.8" fill={inkColor} stroke="none" />
      </g>

      {/* گ (far right - expressive freehand double diagonal bars) */}
      <g stroke={inkColor} strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Main body of گ */}
        <path d="M294 52 C284 62, 274 72, 276 82 C278 90, 294 88, 294 98 C294 112, 278 122, 260 124" />
        {/* Primary top bar of گ */}
        <path d="M326 30 L282 64" />
        {/* Secondary parallel bar of گ */}
        <path d="M335 45 L302 70" />
      </g>
    </svg>
  );
};

/**
 * Interactive frame-by-frame motion showcase demonstrating how the terminal "چ"
 * inside the yellow circle morphs into the chubby-cheeked eating character.
 */
export const ChubbyCheekMotion: React.FC<{ lang: Lang; compact?: boolean }> = ({
  lang,
  compact = false,
}) => {
  const [progress, setProgress] = useState(0); // 0 = Letter چ, 100 = Chubby Cheek Character
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    let frameId: number;
    let start: number | null = null;
    const cycleMs = 4600;

    const tick = (ts: number) => {
      if (start === null) start = ts;
      const elapsed = (ts - start) % cycleMs;
      // Hold at 0, morph to 100, hold at 100, morph back to 0
      let p = 0;
      if (elapsed < 1000) {
        p = 0;
      } else if (elapsed < 2200) {
        const t = (elapsed - 1000) / 1200;
        p = Math.round((0.5 - 0.5 * Math.cos(Math.PI * t)) * 100);
      } else if (elapsed < 3400) {
        p = 100;
      } else {
        const t = (elapsed - 3400) / 1200;
        p = Math.round((0.5 + 0.5 * Math.cos(Math.PI * t)) * 100);
      }
      setProgress(p);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [playing]);

  const t = progress / 100;
  // Interpolate SVG geometry from letter چ → chubby eating face
  const cheekScale = 1 + t * 0.16;
  const blushOpacity = Math.max(0, (t - 0.3) / 0.7);
  const smileOpacity = Math.max(0, (t - 0.45) / 0.55);
  const eyeScaleY = 1 - t * 0.45;

  const frameLabel =
    progress < 30
      ? lang === 'fa'
        ? 'فریم ۱: حرف «چ» در تایپوگرافی Final B'
        : 'Frame 01: Letter "چ" in Final B Logotype'
      : progress < 75
      ? lang === 'fa'
        ? 'فریم ۲: چرخش قوس و نقاط به فرم نیم‌رخ'
        : 'Frame 02: Curve & Dots Morphing to Profile'
      : lang === 'fa'
      ? 'فریم ۳: کاراکتر تپل با لپ پر از غذا!'
      : 'Frame 03: Chubby Persona with Cheek Full of Food!';

  return (
    <div
      className={`rounded-[2rem] border-2 border-gw-black bg-gw-black text-white overflow-hidden shadow-[0_12px_0_#FFD400] ${
        compact ? 'p-5' : 'p-6 sm:p-8'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <span className="inline-flex items-center gap-2 rounded-full bg-gw-yellow/15 text-gw-yellow px-3.5 py-1.5 text-xs font-bold border border-gw-yellow/30">
          <span className="w-2 h-2 rounded-full bg-gw-yellow animate-pulse" />
          {lang === 'fa' ? 'موشن تبدیل «چ» به صورت لپ‌پر' : 'Motion Study: "چ" → Chubby Cheek'}
        </span>
        <span className="font-mono text-xs text-white/60">
          {String(Math.round((progress / 100) * 24)).padStart(2, '0')} / 24 FPS
        </span>
      </div>

      {/* Stage */}
      <div className="relative rounded-[1.5rem] bg-[#1A1917] border border-white/10 py-6 px-4 flex flex-col items-center justify-center overflow-hidden">
        {/* Subtle studio grid */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,212,0,0.45) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        <svg
          viewBox="0 0 220 220"
          className={compact ? 'w-44 h-44 relative z-10' : 'w-56 h-56 relative z-10'}
          aria-label="Interactive Chubby Cheek Logo Morph"
        >
          {/* Yellow Circle pulsing softly as cheek puffs */}
          <circle
            cx="110"
            cy="110"
            r={76 + t * 8}
            fill="#FFD400"
            style={{ transition: 'r 80ms linear' }}
          />

          {/* Soft warm blush emerging on the puffed cheek */}
          <ellipse
            cx={128 + t * 8}
            cy={126}
            rx={22 * cheekScale}
            ry={16 * cheekScale}
            fill="#F97316"
            opacity={blushOpacity * 0.42}
          />

          {/* Main چ stroke morphing into puffed cheek silhouette & happy brow */}
          <path
            d={`M ${68 - t * 6} ${76 - t * 6}
                C ${88} ${60 - t * 10}, ${116 + t * 6} ${60 - t * 8}, ${134 + t * 6} ${70 + t * 4}
                C ${112 - t * 10} ${88}, ${72 - t * 8} ${102}, ${68 - t * 2} ${128}
                C ${64} ${152 + t * 6}, ${92} ${168 + t * 6}, ${126 + t * 10} ${160 - t * 4}
                C ${148 + t * 10} ${154 - t * 6}, ${160 + t * 6} ${138 - t * 8}, ${156 + t * 4} ${120 - t * 4}`}
            fill="none"
            stroke="#111111"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Dot 1 → Happy Eye */}
          <ellipse
            cx={98 - t * 6}
            cy={106 - t * 10}
            rx={6.5 + t * 1.5}
            ry={6.5 * eyeScaleY}
            fill="#111111"
          />

          {/* Dot 2 → Second happy eye / wink accent */}
          <ellipse
            cx={122 + t * 4}
            cy={110 - t * 14}
            rx={6.5 + t * 1.5}
            ry={6.5 * eyeScaleY}
            fill="#111111"
          />

          {/* Dot 3 → Playful mouth/crumb morphing into joyful chewing smile */}
          <circle
            cx={110 + t * 4}
            cy={126 + t * 8}
            r={6.5 * (1 - t * 0.85)}
            fill="#111111"
          />

          {/* Joyful chewing smile curve appearing in Frame 3 */}
          <path
            d="M 96 128 Q 114 146 138 130"
            fill="none"
            stroke="#111111"
            strokeWidth="7.5"
            strokeLinecap="round"
            opacity={smileOpacity}
          />
          {/* Tiny puff lines showing a stuffed happy cheek */}
          <path
            d="M 144 122 C 151 125, 151 135, 144 139"
            fill="none"
            stroke="#111111"
            strokeWidth="5"
            strokeLinecap="round"
            opacity={smileOpacity}
          />
        </svg>

        <p className="relative z-10 mt-3 text-xs sm:text-sm font-bold text-gw-yellow text-center">
          {frameLabel}
        </p>
      </div>

      {/* Controls: Pill-shaped buttons + scrubber */}
      <div className="mt-4 flex flex-col sm:flex-row items-center gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-2 rounded-full bg-gw-yellow text-gw-black font-extrabold px-5 py-2.5 text-xs hover:bg-amber-300 transition-colors"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing
              ? lang === 'fa'
                ? 'توقف'
                : 'Pause'
              : lang === 'fa'
              ? 'پخش موشن'
              : 'Play Morph'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setProgress(0);
            }}
            className="inline-flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 p-2.5 transition-colors"
            title={lang === 'fa' ? 'بازگشت به فریم اول' : 'Reset frame'}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="w-full flex items-center gap-3">
          <span className="text-[11px] font-bold text-white/60 shrink-0">
            {lang === 'fa' ? 'تایپو' : 'Type'}
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={progress}
            onChange={(e) => {
              setPlaying(false);
              setProgress(Number(e.target.value));
            }}
            className="w-full accent-[#FFD400] cursor-pointer h-2 rounded-full"
            aria-label="Morph progress"
          />
          <span className="text-[11px] font-bold text-gw-yellow shrink-0">
            {lang === 'fa' ? 'لپ‌پر' : 'Persona'}
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * Vector conceptual illustrations representing the 4 exploratory Version A drafts
 * mentioned in the Brand Book (archived history before the Final B rebrand).
 */
export const DraftASketchVisual: React.FC<{
  variant: 'circle' | 'burger' | 'sticker' | 'orange';
}> = ({ variant }) => {
  if (variant === 'circle') {
    return (
      <svg viewBox="0 0 180 120" className="w-full h-32">
        <circle cx="90" cy="60" r="46" fill="#FFD400" />
        <path
          d="M58 55 C72 38, 108 38, 122 55 C106 62, 74 62, 58 72 C70 86, 110 86, 124 72"
          fill="none"
          stroke="#111111"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <circle cx="82" cy="70" r="3.5" fill="#111111" />
        <circle cx="94" cy="70" r="3.5" fill="#111111" />
        <circle cx="88" cy="78" r="3.5" fill="#111111" />
      </svg>
    );
  }

  if (variant === 'burger') {
    return (
      <svg viewBox="0 0 180 120" className="w-full h-32">
        {/* Top bun arc formed by lettering */}
        <path
          d="M46 52 C52 28, 128 28, 134 52 Z"
          fill="#FFD400"
          stroke="#111111"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Wavy patty / dense script */}
        <path
          d="M42 64 Q58 56 74 64 T106 64 T138 64"
          fill="none"
          stroke="#111111"
          strokeWidth="9"
          strokeLinecap="round"
        />
        {/* Bottom bun */}
        <path
          d="M48 76 L132 76 C132 92, 48 92, 48 76 Z"
          fill="#FFD400"
          stroke="#111111"
          strokeWidth="5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (variant === 'sticker') {
    return (
      <svg viewBox="0 0 180 120" className="w-full h-32">
        <rect x="26" y="20" width="128" height="80" rx="40" fill="#FFD400" />
        {/* Thick white sticker outline */}
        <path
          d="M52 62 C64 42, 116 42, 128 62 C114 78, 66 78, 52 62 Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="16"
          strokeLinejoin="round"
        />
        {/* Inner dense script */}
        <path
          d="M54 62 C68 46, 112 46, 126 62 M64 68 C80 76, 102 76, 116 66"
          fill="none"
          stroke="#111111"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // orange contrast study
  return (
    <svg viewBox="0 0 180 120" className="w-full h-32">
      <circle cx="90" cy="60" r="46" fill="#FF8A00" />
      <path
        d="M54 52 C62 34, 118 34, 126 52"
        fill="none"
        stroke="#FFD400"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M50 64 Q70 55 90 64 T130 64"
        fill="none"
        stroke="#111111"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M58 78 C72 88, 108 88, 122 78"
        fill="none"
        stroke="#FFD400"
        strokeWidth="10"
        strokeLinecap="round"
      />
    </svg>
  );
};
