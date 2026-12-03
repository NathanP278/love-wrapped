import { motion } from 'framer-motion';
import { WRAPPED_DATA } from '../../data/wrappedData';
import { DiamondPixelBackdrop } from '../visuals/HybridBackdrops';

export function Slide11TopSong() {
  const topTrack = WRAPPED_DATA.tracks[0];

  return (
    <section className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden px-6 pt-24 pb-10 text-center">
      <DiamondPixelBackdrop
        bg="#E63329"
        cornerColors={['#0D0D0F', '#1ED760', '#A6E22E', '#F5E628']}
      />

      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="font-display relative z-10 mt-2 text-[1.95rem] leading-[1.06] text-[#0D0D0F]"
      >
        Our #1 Song
      </motion.h2>

      {/* Official album artwork spotlight with peeking spinning vinyl */}
      <motion.div
        initial={{ opacity: 0, scale: 0.86, rotate: -3 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 my-auto flex flex-col items-center"
      >
        <div className="relative flex items-center justify-center pr-6">
          {/* Spinning vinyl peeking out behind the album sleeve */}
          <motion.div
            aria-hidden="true"
            initial={{ x: -24, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 h-48 w-48 sm:h-56 sm:w-56"
          >
            <svg viewBox="0 0 200 200" className="spin-slow h-full w-full drop-shadow-[0_14px_26px_rgba(0,0,0,0.5)]">
              <circle cx="100" cy="100" r="96" fill="#121214" stroke="#2D2D32" strokeWidth="3" />
              <circle cx="100" cy="100" r="78" fill="none" stroke="#2A2A2F" strokeWidth="1.5" />
              <circle cx="100" cy="100" r="62" fill="none" stroke="#2A2A2F" strokeWidth="1.5" />
              <circle cx="100" cy="100" r="46" fill="none" stroke="#2A2A2F" strokeWidth="1.5" />
              <circle cx="100" cy="100" r="30" fill="#A6E22E" stroke="#0D0D0F" strokeWidth="3" />
              <circle cx="100" cy="100" r="8" fill="#0D0D0F" />
            </svg>
          </motion.div>

          <div className="relative z-10 h-52 w-52 overflow-hidden rounded-[22px] border-4 border-[#0D0D0F] bg-[#141416] shadow-[0_24px_55px_rgba(0,0,0,0.55)] sm:h-60 sm:w-60">
            <img
              src={topTrack.artworkUrl}
              alt={`${topTrack.title} album cover`}
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Live soundwave bars */}
        <div
          aria-hidden="true"
          className="mt-5 flex h-7 items-end gap-1.5"
        >
          <span className="eq-bar eq-bar-1 h-full w-1.5 rounded-full bg-[#0D0D0F]" />
          <span className="eq-bar eq-bar-2 h-full w-1.5 rounded-full bg-[#F5E628]" />
          <span className="eq-bar eq-bar-3 h-full w-1.5 rounded-full bg-[#0D0D0F]" />
          <span className="eq-bar eq-bar-1 h-full w-1.5 rounded-full bg-[#F5E628]" />
          <span className="eq-bar eq-bar-2 h-full w-1.5 rounded-full bg-[#0D0D0F]" />
        </div>

        <h3 className="font-display mt-3 text-[2.2rem] leading-none text-[#F2F1EC] drop-shadow-[0_6px_16px_rgba(0,0,0,0.4)]">
          {topTrack.title}
        </h3>
        <p className="font-heading mt-1.5 text-lg font-extrabold text-[#0D0D0F]">
          {topTrack.artist}
        </p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="safe-bottom relative z-10 rounded-full bg-[#0D0D0F] px-4 py-2 text-xs font-bold text-[#F2F1EC]"
      >
        Official anthem of {WRAPPED_DATA.partnerName} &amp; {WRAPPED_DATA.senderName}
      </motion.p>
    </section>
  );
}
