import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { WRAPPED_DATA } from '../../data/wrappedData';
import { SweepingRibbonsBackdrop } from '../visuals/HybridBackdrops';

export function Slide07Eras() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!autoCycle) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % WRAPPED_DATA.eras.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [autoCycle]);

  const active = WRAPPED_DATA.eras[activeIdx];

  return (
    <section className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden px-6 pt-28 pb-8 text-center">
      <SweepingRibbonsBackdrop colors={active.gradient} />

      {/* Dark vignette for effortless contrast over luminous sweeping ribbons */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial from-black/55 via-black/30 to-black/75"
      />

      <div className="relative z-10 my-auto flex max-w-[28ch] flex-col items-center">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <span
            className="mb-4 inline-flex rounded-full px-3.5 py-1 text-xs font-extrabold tracking-wider text-[#0D0D0F] uppercase"
            style={{ backgroundColor: active.gradient[0] }}
          >
            Era {activeIdx + 1} of 3
          </span>

          <h2 className="font-display text-[2.2rem] leading-[1.04] text-[#F2F1EC] drop-shadow-[0_8px_24px_rgba(0,0,0,0.65)] sm:text-[2.45rem]">
            {active.title}
          </h2>

          <p className="font-heading mt-5 rounded-2xl bg-black/60 px-4 py-3.5 text-base leading-snug font-bold text-[#F2F1EC] ring-1 ring-white/15">
            {active.subtitle}
          </p>
        </motion.div>
      </div>

      {/* Tappable Era selector tabs */}
      <div className="safe-bottom relative z-10 flex items-center gap-2">
        {WRAPPED_DATA.eras.map((era, idx) => {
          const isCurrent = idx === activeIdx;
          return (
            <button
              key={era.id}
              type="button"
              data-interactive="true"
              aria-pressed={isCurrent}
              onClick={() => {
                setAutoCycle(false);
                setActiveIdx(idx);
              }}
              className={`min-h-[44px] cursor-pointer rounded-full px-4 py-2 text-xs font-extrabold transition-all active:scale-95 ${
                isCurrent
                  ? 'bg-[#F2F1EC] text-[#0D0D0F] shadow-md'
                  : 'bg-black/55 text-[#F2F1EC]/85 ring-1 ring-white/20 hover:bg-black/75'
              }`}
            >
              Era {idx + 1}
            </button>
          );
        })}
      </div>
    </section>
  );
}
