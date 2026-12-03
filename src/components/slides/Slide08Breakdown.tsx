import { motion } from 'framer-motion';
import { WRAPPED_DATA } from '../../data/wrappedData';
import { OpArtPatternBackdrop } from '../visuals/HybridBackdrops';

const MAX_DOTS = 15;

export function Slide08Breakdown() {
  return (
    <section className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#141416] px-5 pt-24 pb-7 text-[#F2F1EC]">
      <OpArtPatternBackdrop variant="stripes" accent="#A6E22E" />

      {/* Center dark panel keeping op-art stripes crisp at top and bottom */}
      <div className="relative z-10 my-auto flex flex-col rounded-[28px] bg-[#141416]/95 px-4 py-5 shadow-[0_20px_50px_rgba(0,0,0,0.65)] ring-1 ring-white/12">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="font-display text-[1.65rem] leading-[1.08] text-[#F2F1EC]"
        >
          {WRAPPED_DATA.breakdownHeading}
        </motion.h2>

        <ul className="mt-4 flex flex-col gap-3">
          {WRAPPED_DATA.breakdown.map((item, idx) => {
            const filledDots = Math.max(1, Math.round((item.percent / 30) * MAX_DOTS));
            return (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + idx * 0.08 }}
                className="flex flex-col gap-1.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-heading text-sm font-extrabold text-[#F2F1EC]">
                    {item.label}
                    {item.cheekyNote && (
                      <span className="ml-1.5 text-xs font-semibold text-[#F5E628]">
                        ({item.cheekyNote})
                      </span>
                    )}
                  </span>
                  <span
                    className="tabular-nums font-display shrink-0 text-base"
                    style={{ color: item.color }}
                  >
                    {item.percent}%
                  </span>
                </div>

                {/* 2025 Spotify Wrapped dot-bar matrix */}
                <div
                  aria-hidden="true"
                  className="grid grid-cols-15 gap-1"
                >
                  {Array.from({ length: MAX_DOTS }).map((_, dotIdx) => {
                    const active = dotIdx < filledDots;
                    return (
                      <motion.span
                        key={dotIdx}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          duration: 0.22,
                          delay: 0.18 + idx * 0.07 + dotIdx * 0.018,
                        }}
                        className="h-3 w-full rounded-full"
                        style={{
                          backgroundColor: active ? item.color : 'rgba(242,241,236,0.12)',
                        }}
                      />
                    );
                  })}
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
