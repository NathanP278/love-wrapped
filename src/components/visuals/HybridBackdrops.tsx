import { memo } from 'react';

export const NeonDepthBackdrop = memo(function NeonDepthBackdrop({
  variant = 'magenta',
}: {
  variant?: 'magenta' | 'crimson' | 'blue';
}) {
  const palettes = {
    magenta: ['#FF2E88', '#D91A6A', '#9A0F4E', '#57072E', '#2A0419'],
    crimson: ['#FF4D2E', '#D8261C', '#9E1212', '#5B0A0C', '#290506'],
    blue: ['#32D5FF', '#1D7BFF', '#3A2DFF', '#26148A', '#130943'],
  }[variant];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0D0D0F]"
    >
      {/* Top-right 3D stepped neon tunnel */}
      <svg
        viewBox="0 0 420 420"
        className="absolute -top-12 -right-12 h-[54%] w-[95%] opacity-95"
        preserveAspectRatio="none"
      >
        {palettes.map((fill, i) => {
          const inset = i * 28;
          return (
            <polygon
              key={`top-${fill}`}
              points={`${60 + inset},0 420,0 420,${360 - inset * 0.9} ${180 + inset * 0.8},${280 - inset * 0.55}`}
              fill={fill}
            />
          );
        })}
      </svg>

      {/* Bottom-left stepped neon ribbon */}
      <svg
        viewBox="0 0 420 420"
        className="absolute -bottom-14 -left-14 h-[52%] w-[95%] opacity-95"
        preserveAspectRatio="none"
      >
        {palettes.map((fill, i) => {
          const inset = i * 26;
          return (
            <polygon
              key={`bot-${fill}`}
              points={`0,${80 + inset * 0.85} ${260 - inset * 0.7},${150 + inset * 0.6} ${360 - inset * 0.8},420 0,420`}
              fill={fill}
            />
          );
        })}
      </svg>
    </div>
  );
});

export const DiamondPixelBackdrop = memo(function DiamondPixelBackdrop({
  bg = '#0D0D0F',
  cornerColors = ['#19D3A2', '#2898FF', '#6D42FF', '#FF2E88'],
}: {
  bg?: string;
  cornerColors?: readonly [string, string, string, string];
}) {
  const steps = [0, 1, 2, 3];
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ backgroundColor: bg }}
    >
      {/* Top-left pixel stairs */}
      <svg viewBox="0 0 220 220" className="absolute top-0 left-0 h-44 w-44">
        {steps.map((s) => (
          <rect
            key={`tl-${s}`}
            x={0}
            y={s * 24}
            width={160 - s * 34}
            height={26}
            fill={cornerColors[s]}
          />
        ))}
      </svg>
      {/* Top-right pixel stairs */}
      <svg viewBox="0 0 220 220" className="absolute top-0 right-0 h-44 w-44 -scale-x-100">
        {steps.map((s) => (
          <rect
            key={`tr-${s}`}
            x={0}
            y={s * 24}
            width={160 - s * 34}
            height={26}
            fill={cornerColors[s]}
          />
        ))}
      </svg>
      {/* Bottom-left pixel stairs */}
      <svg viewBox="0 0 220 220" className="absolute bottom-0 left-0 h-44 w-44 -scale-y-100">
        {steps.map((s) => (
          <rect
            key={`bl-${s}`}
            x={0}
            y={s * 24}
            width={160 - s * 34}
            height={26}
            fill={cornerColors[s]}
          />
        ))}
      </svg>
      {/* Bottom-right pixel stairs */}
      <svg
        viewBox="0 0 220 220"
        className="absolute right-0 bottom-0 h-44 w-44 -scale-x-100 -scale-y-100"
      >
        {steps.map((s) => (
          <rect
            key={`br-${s}`}
            x={0}
            y={s * 24}
            width={160 - s * 34}
            height={26}
            fill={cornerColors[s]}
          />
        ))}
      </svg>
    </div>
  );
});

export const SweepingRibbonsBackdrop = memo(function SweepingRibbonsBackdrop({
  colors,
}: {
  colors: readonly [string, string, string];
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0D0D0F]"
    >
      <svg
        viewBox="0 0 420 840"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="ribbon-grad-a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors[0]} />
            <stop offset="50%" stopColor={colors[1]} />
            <stop offset="100%" stopColor={colors[2]} />
          </linearGradient>
          <linearGradient id="ribbon-grad-b" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={colors[2]} />
            <stop offset="50%" stopColor={colors[0]} />
            <stop offset="100%" stopColor={colors[1]} />
          </linearGradient>
        </defs>
        <path
          d="M 280 -40 C 120 180, 70 460, 290 880 L 420 880 C 220 490, 240 210, 420 -40 Z"
          fill="url(#ribbon-grad-a)"
          opacity="0.88"
        />
        <path
          d="M 190 -40 C 30 220, 140 520, 350 880 L 290 880 C 80 510, -20 220, 140 -40 Z"
          fill="url(#ribbon-grad-b)"
          opacity="0.72"
        />
        <path
          d="M 120 -40 C 20 240, 210 560, 420 880 L 395 880 C 185 560, -10 240, 90 -40 Z"
          fill={colors[1]}
          opacity="0.45"
        />
      </svg>
    </div>
  );
});

export const OpArtPatternBackdrop = memo(function OpArtPatternBackdrop({
  variant = 'stripes',
  accent = '#A6E22E',
}: {
  variant?: 'stripes' | 'checker' | 'bullseye' | 'dots' | 'swirl';
  accent?: string;
}) {
  if (variant === 'bullseye') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[#141416]"
      >
        <svg
          viewBox="0 0 420 840"
          className="absolute inset-0 h-full w-full opacity-90"
          preserveAspectRatio="xMidYMid slice"
        >
          {Array.from({ length: 14 }).map((_, i) => (
            <circle
              key={i}
              cx={210}
              cy={370}
              r={460 - i * 32}
              fill={i % 2 === 0 ? '#F2F1EC' : '#141416'}
            />
          ))}
          {/* Hand-drawn scribble accent */}
          <path
            d="M 28 135 C 95 70, 210 175, 380 95 C 330 205, 85 170, 45 255"
            fill="none"
            stroke={accent}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M 38 690 C 140 645, 290 735, 395 660"
            fill="none"
            stroke={accent}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#141416]"
    >
      <div
        className={`absolute inset-x-0 top-0 h-24 opacity-90 ${
          variant === 'checker'
            ? 'opart-checker'
            : variant === 'dots'
              ? 'opart-dots'
              : variant === 'swirl'
                ? 'opart-swirl'
                : 'opart-stripes'
        }`}
      />
      <div
        className={`absolute inset-x-0 bottom-0 h-20 opacity-90 ${
          variant === 'checker'
            ? 'opart-checker'
            : variant === 'dots'
              ? 'opart-dots'
              : variant === 'swirl'
                ? 'opart-swirl'
                : 'opart-stripes'
        }`}
      />
      <svg
        viewBox="0 0 420 840"
        className="absolute inset-0 h-full w-full opacity-70"
        preserveAspectRatio="none"
      >
        <path
          d="M 18 110 C 120 75, 280 140, 405 90"
          fill="none"
          stroke={accent}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M 15 745 C 145 700, 290 780, 408 730"
          fill="none"
          stroke={accent}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
});

export const StarfieldBackdrop = memo(function StarfieldBackdrop({
  tint = '#FF2E88',
}: {
  tint?: string;
}) {
  const stars = [
    [12, 16, 2],
    [82, 14, 1.5],
    [28, 32, 1.5],
    [71, 27, 2.2],
    [90, 42, 1.6],
    [15, 58, 2],
    [62, 65, 1.4],
    [84, 74, 2.2],
    [22, 82, 1.8],
    [48, 88, 1.5],
    [39, 19, 1.2],
    [55, 44, 1.8],
  ] as const;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#0D0D0F]"
    >
      <div
        className="absolute inset-0 opacity-35"
        style={{
          background: `radial-gradient(circle at 50% 88%, ${tint}, transparent 62%), radial-gradient(circle at 18% 18%, #9D9BFF55, transparent 52%)`,
        }}
      />
      {stars.map(([x, y, size], idx) => (
        <span
          key={idx}
          className="absolute rounded-full bg-[#F2F1EC]/70"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            width: `${size * 2}px`,
            height: `${size * 2}px`,
          }}
        />
      ))}
    </div>
  );
});
