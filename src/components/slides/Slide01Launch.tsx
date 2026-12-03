import { motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { WRAPPED_DATA } from '../../data/wrappedData';
import { NeonDepthBackdrop } from '../visuals/HybridBackdrops';

interface Slide01LaunchProps {
  onStart: () => void;
}

export function Slide01Launch({ onStart }: Slide01LaunchProps) {
  return (
    <section className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden px-6 pt-16 pb-10 text-center">
      <NeonDepthBackdrop variant="magenta" />

      {/* Top badge */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 inline-flex items-center gap-2 rounded-full bg-black/65 px-4 py-2 text-xs font-bold tracking-widest text-[#F2F1EC] uppercase ring-1 ring-white/20"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#1ED760]" aria-hidden="true" />
        <span>{WRAPPED_DATA.editionLabel}</span>
      </motion.div>

      {/* Center hero */}
      <div className="relative z-20 my-auto flex flex-col items-center">
        <motion.h1
          initial={{ opacity: 0, scale: 0.86, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[3.35rem] leading-[0.95] text-[#F2F1EC] drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)] sm:text-[3.75rem]"
        >
          Hi {WRAPPED_DATA.partnerName}.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading mt-5 max-w-[26ch] text-xl leading-snug font-bold text-[#F2F1EC]/95"
        >
          {WRAPPED_DATA.monthsaryNumber} {WRAPPED_DATA.milestoneUnit} together. Ready for your Wrapped?
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.36 }}
          className="mt-3 text-sm font-medium text-[#F2F1EC]/75"
        >
          Made with love by {WRAPPED_DATA.senderName} · {WRAPPED_DATA.monthsaryDateLabel}
        </motion.p>
      </div>

      {/* Bottom CTA that unlocks browser audio synchronously */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="safe-bottom relative z-20 flex w-full flex-col items-center gap-3"
      >
        <button
          type="button"
          data-interactive="true"
          onClick={onStart}
          className="group inline-flex min-h-[54px] w-full max-w-[290px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#1ED760] px-7 py-3.5 font-heading text-base font-extrabold text-[#0D0D0F] shadow-[0_14px_34px_rgba(0,0,0,0.6)] ring-2 ring-[#0D0D0F]/30 transition-transform hover:scale-[1.02] active:scale-[0.97]"
        >
          <Volume2 className="h-5 w-5 transition-transform group-hover:scale-110" aria-hidden="true" />
          <span>Tap to Unwrap {WRAPPED_DATA.monthsaryNumber}</span>
        </button>
        <p className="rounded-full bg-black/60 px-3.5 py-1 text-xs font-semibold text-[#F2F1EC]/95">
          Turn your sound on for our soundtrack
        </p>
      </motion.div>
    </section>
  );
}
