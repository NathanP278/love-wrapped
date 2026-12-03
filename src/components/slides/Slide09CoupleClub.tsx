import { motion } from 'framer-motion';
import { WRAPPED_DATA } from '../../data/wrappedData';
import { OpArtPatternBackdrop } from '../visuals/HybridBackdrops';

const CHIP_COLORS = ['#A6E22E', '#FF4D2E', '#9D9BFF', '#F5E628', '#FF2E88'] as const;

export function Slide09CoupleClub() {
  return (
    <section className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden px-5 pt-24 pb-8 text-center">
      <OpArtPatternBackdrop variant="bullseye" accent="#A6E22E" />

      {/* Center geometric club emblem mirroring 2025 Wrapped Club badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mt-2 flex h-32 w-32 items-center justify-center rounded-full border-4 border-[#0D0D0F] bg-[#9D9BFF] shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
      >
        <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
          <polygon
            points="60,8 73,41 108,41 80,62 91,96 60,75 29,96 40,62 12,41 47,41"
            fill="#A6E22E"
            stroke="#0D0D0F"
            strokeWidth="4"
            strokeLinejoin="round"
            className="spin-slow"
            style={{ transformOrigin: '60px 58px' }}
          />
          <circle cx="60" cy="58" r="18" fill="#0D0D0F" />
          <text
            x="60"
            y="64"
            textAnchor="middle"
            fill="#F2F1EC"
            fontSize="16"
            fontWeight="900"
            fontFamily="Archivo Black, sans-serif"
          >
            {WRAPPED_DATA.monthsaryNumber}
          </text>
        </svg>
      </motion.div>

      {/* Club title banner */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.16 }}
        className="relative z-10 w-full rounded-[24px] bg-[#141416] px-4 py-5 shadow-[0_20px_48px_rgba(0,0,0,0.7)] ring-2 ring-[#F2F1EC]"
      >
        <h2 className="font-display text-[1.55rem] leading-[1.08] text-[#F2F1EC]">
          {WRAPPED_DATA.coupleClub.name}
        </h2>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {WRAPPED_DATA.coupleClub.traits.map((trait, idx) => (
            <motion.span
              key={trait}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.26 + idx * 0.07 }}
              className="rounded-full px-3 py-1.5 text-xs font-extrabold text-[#0D0D0F]"
              style={{ backgroundColor: CHIP_COLORS[idx % CHIP_COLORS.length] }}
            >
              {trait}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Relationship Age kicker */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.45 }}
        className="safe-bottom font-heading relative z-10 max-w-[30ch] rounded-2xl bg-[#FF4D2E] px-4 py-3 text-sm font-extrabold text-[#0D0D0F] shadow-lg"
      >
        {WRAPPED_DATA.coupleClub.ageKicker}
      </motion.p>
    </section>
  );
}
