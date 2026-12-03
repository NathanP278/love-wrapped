import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { WRAPPED_DATA } from '../../data/wrappedData';
import { DiamondPixelBackdrop } from '../visuals/HybridBackdrops';

export function Slide03BiggestDay() {
  const [frontIdx, setFrontIdx] = useState<0 | 1>(0);
  const photos = WRAPPED_DATA.biggestDay.photos;

  const swapPhoto = () => {
    setFrontIdx((prev) => (prev === 0 ? 1 : 0));
  };

  return (
    <section className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden px-6 pt-24 pb-8 text-center">
      <DiamondPixelBackdrop
        bg="#0D0D0F"
        cornerColors={['#19D3A2', '#2898FF', '#7B42FF', '#FF2E88']}
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 mt-2"
      >
        <h2 className="font-display text-[1.95rem] leading-[1.06] text-[#F2F1EC] sm:text-[2.2rem]">
          Your biggest day was {WRAPPED_DATA.biggestDay.dateLabel}
        </h2>
        <p className="font-heading mt-2.5 text-lg font-extrabold text-[#19D3A2]">
          {WRAPPED_DATA.biggestDay.headline}
        </p>
      </motion.div>

      {/* Interactive tilted dual-photo stack */}
      <button
        type="button"
        data-interactive="true"
        onClick={swapPhoto}
        aria-label="Swap highlight photo"
        className="relative z-10 my-4 h-[290px] w-[265px] cursor-pointer focus-visible:rounded-3xl sm:h-[320px] sm:w-[285px]"
      >
        {photos.map((src, idx) => {
          const isFront = frontIdx === idx;
          return (
            <motion.div
              key={src}
              data-front={isFront ? 'true' : 'false'}
              animate={{
                rotate: isFront ? (idx === 0 ? -3 : 3) : idx === 0 ? -9 : 9,
                scale: isFront ? 1 : 0.91,
                x: isFront ? 0 : idx === 0 ? -20 : 20,
                y: isFront ? 0 : 12,
                zIndex: isFront ? 20 : 10,
              }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="absolute inset-0 overflow-hidden rounded-[26px] border-4 border-[#F2F1EC] bg-[#1C1C1E] shadow-[0_18px_42px_rgba(0,0,0,0.65)]"
            >
              <img
                src={src}
                alt={`Biggest day highlight ${idx + 1}`}
                fetchPriority={idx === 0 ? 'high' : undefined}
                className="h-full w-full object-cover"
              />
            </motion.div>
          );
        })}
      </button>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.25 }}
        className="safe-bottom relative z-10 flex flex-col items-center gap-2"
      >
        <p className="max-w-[28ch] text-sm font-semibold text-[#F2F1EC]/90">
          {WRAPPED_DATA.biggestDay.subcopy}
        </p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-bold text-[#F2F1EC]">
          <Sparkles className="h-3.5 w-3.5 text-[#F5E628]" aria-hidden="true" />
          <span>Tap photo to flip</span>
        </span>
      </motion.div>
    </section>
  );
}
