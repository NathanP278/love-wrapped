import { motion } from 'framer-motion';
import { WRAPPED_DATA } from '../../data/wrappedData';
import { StarfieldBackdrop } from '../visuals/HybridBackdrops';

export function Slide06ErasIntro() {
  return (
    <section className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-7 text-center">
      <StarfieldBackdrop tint="#F5E628" />

      <div className="relative z-10 flex max-w-[26ch] flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[2.25rem] leading-[1.06] text-[#F2F1EC]"
        >
          {WRAPPED_DATA.monthsaryNumber} {WRAPPED_DATA.milestoneUnit}. Three totally different eras.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="font-heading mt-4 text-base font-bold text-[#F5E628]"
        >
          Here is how we evolved.
        </motion.p>
      </div>
    </section>
  );
}
