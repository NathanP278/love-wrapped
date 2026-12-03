import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { WRAPPED_DATA, type TrackItem } from '../../data/wrappedData';

interface Slide12TopSongsListProps {
  activeTrackId: string | null;
  onPreviewTrack: (track: TrackItem) => void;
}

export function Slide12TopSongsList({
  activeTrackId,
  onPreviewTrack,
}: Slide12TopSongsListProps) {
  return (
    <section className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#E63329] px-5 pt-24 pb-7 text-[#0D0D0F]">
      {/* Angled green/black accents echoing 2024 Top Artists red slide */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 120"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full"
        preserveAspectRatio="none"
      >
        <polygon points="0,120 420,58 420,120" fill="#1ED760" />
        <polygon points="0,120 260,90 420,120" fill="#0D0D0F" />
      </svg>

      <div className="relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="font-display text-[2rem] leading-[1.04] text-[#0D0D0F]"
        >
          Your Top 5 Shared Songs
        </motion.h2>
        <p className="font-heading mt-1 text-sm font-extrabold text-[#0D0D0F]">
          Tap any track to play its preview
        </p>
      </div>

      <ol className="relative z-10 my-auto flex flex-col gap-2.5 py-2">
        {WRAPPED_DATA.tracks.map((track, idx) => {
          const isPlaying = activeTrackId === track.id;
          return (
            <motion.li
              key={track.id}
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.32, delay: 0.06 + idx * 0.055, ease: [0.16, 1, 0.3, 1] }}
            >
              <button
                type="button"
                data-interactive="true"
                aria-pressed={isPlaying}
                onClick={() => onPreviewTrack(track)}
                aria-label={`Play ${track.title} by ${track.artist}`}
                className={`flex min-h-[56px] w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-2 text-left transition-all active:scale-[0.98] ${
                  isPlaying
                    ? 'bg-[#0D0D0F] text-[#F2F1EC] shadow-lg ring-2 ring-[#1ED760]'
                    : 'bg-[#F2F1EC] text-[#0D0D0F] shadow-sm hover:bg-white'
                }`}
              >
                <span className="tabular-nums font-display w-6 shrink-0 text-center text-xl">
                  {track.rank}
                </span>

                <img
                  src={track.artworkUrl}
                  alt={track.title}
                  className="h-12 w-12 shrink-0 rounded-lg object-cover shadow-sm"
                />

                <div className="min-w-0 flex-1">
                  <div className="font-heading truncate text-[15px] font-extrabold">
                    {track.title}
                  </div>
                  <div
                    className={`truncate text-xs font-bold ${
                      isPlaying ? 'text-[#1ED760]' : 'text-[#141416]/75'
                    }`}
                  >
                    {track.artist}
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    isPlaying
                      ? 'bg-[#1ED760] text-[#0D0D0F]'
                      : 'bg-[#0D0D0F]/85 text-[#F2F1EC]'
                  }`}
                >
                  {isPlaying ? (
                    <span className="inline-flex h-3.5 items-end gap-[2.5px]">
                      <span className="eq-bar eq-bar-1 h-full w-[2.5px] rounded-full bg-[#0D0D0F]" />
                      <span className="eq-bar eq-bar-2 h-full w-[2.5px] rounded-full bg-[#0D0D0F]" />
                      <span className="eq-bar eq-bar-3 h-full w-[2.5px] rounded-full bg-[#0D0D0F]" />
                    </span>
                  ) : (
                    <Play className="h-4 w-4 fill-current" />
                  )}
                </span>
              </button>
            </motion.li>
          );
        })}
      </ol>

      <div className="safe-bottom relative z-10 text-center">
        <p className="inline-block rounded-full bg-[#0D0D0F] px-3.5 py-1 text-xs font-bold text-[#F2F1EC]">
          Every song reminds me of you
        </p>
      </div>
    </section>
  );
}
