import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { WRAPPED_DATA } from '../../data/wrappedData';
import { getElapsedStats } from '../../lib/timeStats';
import { NeonDepthBackdrop } from '../visuals/HybridBackdrops';

const minuteFormat = new Intl.NumberFormat('en-US');

function LiveCounter() {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const initialStats = getElapsedStats(WRAPPED_DATA.startIso, nowMs);
  const [displayMinutes, setDisplayMinutes] = useState(initialStats.minutes);

  // Brisk 850ms ease-out count-up on entrance, then hands off to live 1s ticking
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const target = getElapsedStats(WRAPPED_DATA.startIso, Date.now()).minutes;
    if (prefersReduced || target === 0 || typeof requestAnimationFrame === 'undefined') {
      setDisplayMinutes(target);
      return;
    }

    const from = Math.max(0, target - 18500);
    const start = performance.now();
    const duration = 850;
    let rafId = 0;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayMinutes(Math.round(from + (target - from) * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      const nextNow = Date.now();
      setNowMs(nextNow);
      setDisplayMinutes(getElapsedStats(WRAPPED_DATA.startIso, nextNow).minutes);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const stats = getElapsedStats(WRAPPED_DATA.startIso, nowMs);

  return (
    <div className="flex w-full flex-col items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="tabular-nums font-display text-[3.1rem] leading-none text-[#F5E628] drop-shadow-[0_8px_22px_rgba(0,0,0,0.45)] sm:text-[3.5rem]"
      >
        {minuteFormat.format(displayMinutes)}
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.14 }}
        className="font-heading mt-3 text-2xl font-extrabold text-[#F2F1EC]"
      >
        minutes together
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.28 }}
        className="mt-7 grid w-full max-w-[330px] grid-cols-3 gap-2.5"
      >
        <div className="rounded-2xl bg-black/55 px-2.5 py-3.5 ring-1 ring-white/15">
          <div className="tabular-nums font-display text-xl text-[#F2F1EC]">
            {stats.formattedDays}
          </div>
          <div className="mt-0.5 text-[11px] font-bold tracking-wide text-[#F2F1EC]/75 uppercase">
            days
          </div>
        </div>

        <div className="rounded-2xl bg-black/55 px-2.5 py-3.5 ring-1 ring-white/15">
          <div className="tabular-nums font-display text-xl text-[#F2F1EC]">
            {stats.formattedHours}
          </div>
          <div className="mt-0.5 text-[11px] font-bold tracking-wide text-[#F2F1EC]/75 uppercase">
            hours
          </div>
        </div>

        <div className="rounded-2xl bg-black/55 px-2.5 py-3.5 ring-1 ring-white/15">
          <div className="tabular-nums font-display text-xl text-[#1ED760]">
            {WRAPPED_DATA.monthsaryNumber}
          </div>
          <div className="mt-0.5 text-[11px] font-bold tracking-wide text-[#F2F1EC]/75 uppercase">
            {WRAPPED_DATA.milestoneUnit}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Slide02TimeReceipt() {
  return (
    <section className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-10 text-center">
      <NeonDepthBackdrop variant="crimson" />

      <div className="relative z-10 flex w-full flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-4 text-sm font-bold text-[#F2F1EC]/85"
        >
          Since {WRAPPED_DATA.startDisplay}, we hit
        </motion.p>

        <LiveCounter />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.42 }}
          className="mt-7 max-w-[28ch] rounded-2xl bg-[#0D0D0F]/75 px-4 py-3 text-sm font-bold text-[#F2F1EC] ring-1 ring-[#F5E628]/40"
        >
          {WRAPPED_DATA.timeReceiptTagline}
        </motion.p>
      </div>
    </section>
  );
}
