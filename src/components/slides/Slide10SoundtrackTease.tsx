import { motion } from 'framer-motion';
import { DiamondPixelBackdrop } from '../visuals/HybridBackdrops';

export function Slide10SoundtrackTease() {
  return (
    <section className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-7 text-center">
      <DiamondPixelBackdrop
        bg="#E63329"
        cornerColors={['#0D0D0F', '#1ED760', '#A6E22E', '#F5E628']}
      />

      <div className="relative z-10 flex max-w-[24ch] flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="font-display text-[2.25rem] leading-[1.06] text-[#0D0D0F]"
        >
          Now for our soundtrack.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="font-heading mt-4 rounded-full bg-[#0D0D0F] px-4 py-1.5 text-base font-extrabold text-[#F2F1EC]"
        >
          Ready for our #1 song?
        </motion.p>

        <div className="mt-6 flex items-center gap-3">
          {['3', '2', '1'].map((num, idx) => (
            <motion.span
              key={num}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.45 + idx * 0.45 }}
              className="font-display inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0D0D0F] text-xl text-[#F5E628]"
            >
              {num}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
