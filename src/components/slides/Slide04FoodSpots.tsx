import { motion } from 'framer-motion';
import { WRAPPED_DATA } from '../../data/wrappedData';

export function Slide04FoodSpots() {
  return (
    <section className="safe-bottom relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F5E628] px-5 pt-22 text-[#0D0D0F]">
      {/* Diagonal bottom corner ribbons mirroring 2024 Wrapped yellow Top Songs card */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 140"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full"
        preserveAspectRatio="none"
      >
        <polygon points="0,140 0,68 270,140" fill="#19D3A2" />
        <polygon points="0,140 0,104 170,140" fill="#0D0D0F" />
        <polygon points="420,140 420,88 220,140" fill="#2898FF" />
      </svg>

      <div className="relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="font-display text-[2.05rem] leading-[1.02] text-[#0D0D0F]"
        >
          Your Top 5 Food Spots
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="font-heading mt-1.5 text-sm font-bold text-[#0D0D0F]/80"
        >
          {WRAPPED_DATA.foodSubtitle}
        </motion.p>
      </div>

      <ol className="relative z-10 my-auto flex flex-col gap-2 py-2">
        {WRAPPED_DATA.foodSpots.map((spot, idx) => (
          <motion.li
            key={spot.name}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.45,
              delay: 0.14 + idx * 0.09,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="flex items-center gap-3 rounded-2xl bg-[#0D0D0F]/8 px-3 py-1.5 ring-1 ring-[#0D0D0F]/10"
          >
            <span className="tabular-nums font-display w-7 shrink-0 text-center text-2xl text-[#0D0D0F]">
              {spot.rank}
            </span>
            <img
              src={spot.photo}
              alt={spot.name}
              fetchPriority={idx === 0 ? 'high' : undefined}
              className="h-11 w-11 shrink-0 rounded-xl object-cover shadow-[0_6px_14px_rgba(0,0,0,0.2)] ring-2 ring-[#0D0D0F]/15 sm:h-13 sm:w-13"
            />
            <div className="min-w-0 flex-1">
              <div className="font-heading truncate text-lg font-extrabold text-[#0D0D0F]">
                {spot.name}
              </div>
              {spot.badge && (
                <span className="mt-0.5 inline-block rounded-full bg-[#0D0D0F] px-2.5 py-0.5 text-[11px] font-extrabold text-[#F5E628]">
                  {spot.badge}
                </span>
              )}
            </div>
          </motion.li>
        ))}
      </ol>

      <div className="relative z-10 pb-1 text-center">
        <p className="inline-block rounded-full bg-[#0D0D0F] px-3.5 py-1 text-xs font-bold text-[#F2F1EC]">
          {WRAPPED_DATA.foodFooterPill}
        </p>
      </div>
    </section>
  );
}
