import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { WRAPPED_DATA } from '../../data/wrappedData';

const MONTHS = [
  'JAN',
  'FEB',
  'MAR',
  'APR',
  'MAY',
  'JUN',
  'JUL',
  'AUG',
  'SEP',
  'OCT',
  'NOV',
  'DEC',
] as const;

export function Slide05PeakMonths() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!autoCycle) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % WRAPPED_DATA.peakMonths.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [autoCycle]);

  const active = WRAPPED_DATA.peakMonths[activeIdx];
  const pointerAngleDeg = active.monthIndex * 30 - 90;
  const pointerRad = (pointerAngleDeg * Math.PI) / 180;
  const markerX = 160 + Math.cos(pointerRad) * 124;
  const markerY = 160 + Math.sin(pointerRad) * 124;

  return (
    <section
      className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden px-5 pt-24 pb-7 text-center transition-colors duration-500"
      style={{ backgroundColor: active.bgColor, color: active.inkColor }}
    >
      {/* Top heading */}
      <div className="relative z-10">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-display text-[1.9rem] leading-[1.06]">
            {active.title}
          </h2>
          <p className="font-heading mt-1.5 text-sm font-extrabold opacity-85">
            Peak moment · {active.monthLabel}
          </p>
        </motion.div>
      </div>

      {/* 2023 Spotify Wrapped inspired 12-month radial waveform wheel */}
      <div className="relative z-10 my-2 flex h-[296px] w-[296px] items-center justify-center sm:h-[316px] sm:w-[316px]">
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full overflow-visible"
          aria-label="12 month peak moment radial dial"
        >
          <defs>
            <radialGradient id="peak-blob-grad" cx="50%" cy="50%" r="54%">
              <stop offset="52%" stopColor={active.accentColor} stopOpacity="0.95" />
              <stop offset="82%" stopColor="#FF2E88" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#F5E628" stopOpacity="0.65" />
            </radialGradient>
          </defs>

          {/* Organic wavy blob ring */}
          <motion.path
            animate={{ rotate: active.monthIndex * 30 }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            style={{ transformOrigin: '160px 160px' }}
            d="M 160 22 C 194 14, 232 36, 256 62 C 282 88, 304 124, 296 160 C 304 196, 280 232, 254 256 C 228 282, 194 302, 160 294 C 124 302, 88 282, 64 256 C 36 232, 18 196, 24 160 C 18 124, 38 88, 64 62 C 90 36, 124 16, 160 22 Z"
            fill="url(#peak-blob-grad)"
          />

          {/* Inner circular ring */}
          <circle
            cx={160}
            cy={160}
            r={114}
            fill={active.bgColor}
            fillOpacity={0.88}
            stroke={active.inkColor}
            strokeOpacity={0.22}
            strokeWidth={1.5}
          />

          {/* 12 Month labels around the ring with clear breathing room outside center photo */}
          {MONTHS.map((label, mIdx) => {
            const angleDeg = mIdx * 30 - 90;
            const rad = (angleDeg * Math.PI) / 180;
            const x = 160 + Math.cos(rad) * 97;
            const y = 160 + Math.sin(rad) * 97;
            const isSelected = mIdx === active.monthIndex;

            return (
              <text
                key={label}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                fill={active.inkColor}
                fontSize={isSelected ? '11' : '9'}
                fontWeight={isSelected ? '900' : '700'}
                opacity={isSelected ? 1 : 0.78}
              >
                {label}
              </text>
            );
          })}

          {/* Orbiting peak indicator dot */}
          <motion.g
            animate={{ x: markerX - 160, y: markerY - 160 }}
            transition={{ type: 'spring', stiffness: 170, damping: 18 }}
          >
            <circle
              cx={160}
              cy={160}
              r={12}
              fill="#0D0D0F"
              stroke="#F2F1EC"
              strokeWidth={2.5}
            />
            <rect x={156} y={156} width={8} height={8} rx={1.5} fill="#F2F1EC" />
          </motion.g>
        </svg>

        {/* Center square memory photo */}
        <div className="absolute h-[108px] w-[108px] overflow-hidden rounded-2xl border-3 border-[#F2F1EC] bg-[#1C1C1E] shadow-[0_14px_30px_rgba(0,0,0,0.45)] sm:h-[118px] sm:w-[118px]">
          <motion.img
            key={active.photo}
            src={active.photo}
            alt={active.title}
            fetchPriority="high"
            initial={{ opacity: 0.3, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Tappable peak month switcher pills */}
      <div className="safe-bottom relative z-10 flex flex-wrap items-center justify-center gap-2">
        {WRAPPED_DATA.peakMonths.map((item, idx) => {
          const isCurrent = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              data-interactive="true"
              aria-pressed={isCurrent}
              onClick={() => {
                setAutoCycle(false);
                setActiveIdx(idx);
              }}
              className={`min-h-[44px] cursor-pointer rounded-full px-4 py-2 text-xs font-extrabold transition-all active:scale-95 ${
                isCurrent
                  ? 'bg-[#0D0D0F] text-[#F2F1EC] shadow-md'
                  : 'bg-black/20 text-current hover:bg-black/30'
              }`}
            >
              {item.monthLabel}
            </button>
          );
        })}
      </div>
    </section>
  );
}
