import { useRef, useState } from 'react';
import { motion, type PanInfo } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { WRAPPED_DATA } from '../../data/wrappedData';
import { OpArtPatternBackdrop } from '../visuals/HybridBackdrops';

interface Slide13PhotoStackProps {
  onContinue: () => void;
}

export function Slide13PhotoStack({ onContinue }: Slide13PhotoStackProps) {
  const photos = WRAPPED_DATA.favoritePhotos;
  const [currentIdx, setCurrentIdx] = useState(0);
  const didDragRef = useRef(false);

  const nextPhoto = () => {
    setCurrentIdx((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrentIdx((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleDragStart = () => {
    didDragRef.current = true;
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55) {
      nextPhoto();
    } else if (info.offset.x > 55) {
      prevPhoto();
    }
    window.setTimeout(() => {
      didDragRef.current = false;
    }, 80);
  };

  const handleCardClick = () => {
    if (didDragRef.current) return;
    nextPhoto();
  };

  const visibleIndices = [
    currentIdx,
    (currentIdx + 1) % photos.length,
    (currentIdx + 2) % photos.length,
  ];

  return (
    <section className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-[#141416] px-5 pt-24 pb-7 text-[#F2F1EC]">
      <OpArtPatternBackdrop variant="checker" accent="#A6E22E" />

      {/* Title & Counter */}
      <div className="relative z-10 flex w-full items-center justify-between rounded-2xl bg-[#141416]/90 px-4 py-2.5 ring-1 ring-white/15">
        <h2 className="font-display text-xl text-[#F2F1EC]">Favorite Moments</h2>
        <span className="tabular-nums rounded-full bg-[#A6E22E] px-3 py-1 text-xs font-extrabold text-[#0D0D0F]">
          {currentIdx + 1} / {photos.length}
        </span>
      </div>

      {/* Swipeable / tappable photo stack (zero captions as requested) */}
      <div
        data-interactive="true"
        className="relative z-10 my-3 flex h-[340px] w-full max-w-[300px] items-center justify-center sm:h-[385px] sm:max-w-[320px]"
      >
        {visibleIndices
          .slice()
          .reverse()
          .map((photoIdx, stackPosFromBack) => {
            const depth = visibleIndices.length - 1 - stackPosFromBack;
            const isTop = depth === 0;
            const rotation = depth === 0 ? 0 : depth === 1 ? 4 : -4;
            const scale = 1 - depth * 0.055;
            const yOffset = depth * 12;

            return (
              <motion.div
                key={photos[photoIdx]}
                drag={isTop ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.45}
                onDragStart={isTop ? handleDragStart : undefined}
                onDragEnd={isTop ? handleDragEnd : undefined}
                onClick={isTop ? handleCardClick : undefined}
                animate={{
                  scale,
                  y: yOffset,
                  rotate: rotation,
                  zIndex: 20 - depth,
                  opacity: 1 - depth * 0.14,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className={`absolute inset-0 overflow-hidden rounded-[26px] border-4 border-[#F2F1EC] bg-[#1C1C1E] shadow-[0_20px_48px_rgba(0,0,0,0.65)] ${
                  isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                }`}
              >
                <img
                  src={photos[photoIdx]}
                  alt={`Favorite memory ${photoIdx + 1} of ${photos.length}`}
                  fetchPriority={isTop ? 'high' : 'low'}
                  loading={isTop ? 'eager' : 'lazy'}
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            );
          })}
      </div>

      {/* Bottom controls */}
      <div className="safe-bottom relative z-10 flex w-full items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            data-interactive="true"
            onClick={prevPhoto}
            aria-label="Previous photo"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full bg-[#0D0D0F] text-[#F2F1EC] shadow-lg ring-2 ring-white/40 transition-colors hover:bg-[#1C1C1E] active:scale-95"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            data-interactive="true"
            onClick={nextPhoto}
            aria-label="Next photo"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full bg-[#0D0D0F] text-[#F2F1EC] shadow-lg ring-2 ring-white/40 transition-colors hover:bg-[#1C1C1E] active:scale-95"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          data-interactive="true"
          onClick={onContinue}
          className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[#F2F1EC] px-6 py-2.5 font-heading text-sm font-extrabold text-[#0D0D0F] shadow-lg transition-transform hover:scale-[1.02] active:scale-95"
        >
          <span>Next</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
