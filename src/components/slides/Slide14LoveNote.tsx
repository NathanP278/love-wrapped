import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import { WRAPPED_DATA } from '../../data/wrappedData';
import { StarfieldBackdrop } from '../visuals/HybridBackdrops';

interface Slide14LoveNoteProps {
  onContinue: () => void;
}

export function Slide14LoveNote({ onContinue }: Slide14LoveNoteProps) {
  return (
    <section className="relative flex h-full w-full flex-col justify-between overflow-hidden px-5 pt-24 pb-7 text-[#F2F1EC]">
      <StarfieldBackdrop tint="#FF2E88" />

      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex items-center gap-2.5"
        >
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FF2E88]/20 text-[#FF2E88] ring-1 ring-[#FF2E88]/40">
            <Heart className="h-5 w-5 fill-current" aria-hidden="true" />
          </span>
          <h2 className="font-display text-[1.6rem] leading-[1.1] text-[#F2F1EC]">
            {WRAPPED_DATA.closingHeading}
          </h2>
        </motion.div>

        {/* Scrollable letter area so compact screens (375x667) never clip */}
        <motion.div
          data-interactive="true"
          tabIndex={0}
          role="region"
          aria-label={`Closing note from ${WRAPPED_DATA.senderName}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16 }}
          className="wrapped-scroll mt-4 min-h-0 flex-1 overflow-y-auto rounded-[24px] bg-[#120A12]/84 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.45)] ring-1 ring-white/15 backdrop-blur-sm"
        >
          <p className="text-[15px] leading-[1.68] font-medium text-[#F2F1EC]/95 sm:text-base">
            {WRAPPED_DATA.closingMessage}
          </p>
          <p className="font-heading mt-5 text-base font-extrabold text-[#FF2E88]">
            Love, {WRAPPED_DATA.senderName}
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="safe-bottom relative z-10 mt-4 flex justify-center"
      >
        <button
          type="button"
          data-interactive="true"
          onClick={onContinue}
          className="inline-flex min-h-[50px] w-full max-w-[290px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2F1EC] px-6 py-3 font-heading text-sm font-extrabold text-[#0D0D0F] shadow-lg transition-transform hover:scale-[1.02] active:scale-95"
        >
          <span>See Our {WRAPPED_DATA.monthsaryNumber} Card</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </motion.div>
    </section>
  );
}
