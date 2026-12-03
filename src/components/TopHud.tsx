import type { RefObject } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { WRAPPED_DATA, type TrackItem } from '../data/wrappedData';
import type { SlideConfig } from '../lib/storyState';

interface TopHudProps {
  slides: readonly SlideConfig[];
  currentIndex: number;
  activeBarRef: RefObject<HTMLDivElement | null>;
  initialFill: number;
  activeTrack: TrackItem | null;
  isPaused: boolean;
  isMuted: boolean;
  onTogglePause: () => void;
  onToggleMute: () => void;
  onReplay: () => void;
}

export function TopHud({
  slides,
  currentIndex,
  activeBarRef,
  initialFill,
  activeTrack,
  isPaused,
  isMuted,
  onTogglePause,
  onToggleMute,
  onReplay,
}: TopHudProps) {
  const contentSlides = slides.slice(1);
  const activeBarIdx = currentIndex - 1;

  return (
    <header className="safe-top pointer-events-none absolute inset-x-0 top-0 z-30 px-3 pb-2">
      {/* Strong top scrim so controls and track text stay razor-sharp over high-contrast op-art */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/95 via-black/72 to-transparent"
      />

      {/* Segmented progress track */}
      <div
        className="relative z-10 flex w-full gap-1"
        role="progressbar"
        aria-label="Story progress"
        aria-valuemin={1}
        aria-valuemax={contentSlides.length}
        aria-valuenow={Math.max(1, currentIndex)}
      >
        {contentSlides.map((s, idx) => {
          const isCurrent = idx === activeBarIdx;
          const fillRatio = idx < activeBarIdx ? 1 : isCurrent ? initialFill : 0;
          return (
            <div
              key={s.id}
              className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30"
            >
              <div
                ref={isCurrent ? activeBarRef : undefined}
                className="h-full w-full origin-left bg-white will-change-transform"
                style={{ transform: `scaleX(${fillRatio})` }}
              />
            </div>
          );
        })}
      </div>

      {/* Top row: Brand + Now Playing + Controls */}
      <div className="relative z-10 mt-2 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1ED760] font-display text-[11px] font-black text-[#0D0D0F] shadow-sm">
            {WRAPPED_DATA.monthsaryNumber}
          </span>
          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-extrabold tracking-wider text-white uppercase">
                Wrapped
              </span>
              {activeTrack && !isMuted && (
                <span
                  aria-hidden="true"
                  className="inline-flex h-3 items-end gap-[2px]"
                >
                  <span className="eq-bar eq-bar-1 h-full w-[2px] rounded-full bg-[#1ED760]" />
                  <span className="eq-bar eq-bar-2 h-full w-[2px] rounded-full bg-[#1ED760]" />
                  <span className="eq-bar eq-bar-3 h-full w-[2px] rounded-full bg-[#1ED760]" />
                </span>
              )}
            </div>
            {activeTrack && (
              <p className="truncate text-[11px] font-medium text-white/85">
                {activeTrack.title} · {activeTrack.artist}
              </p>
            )}
          </div>
        </div>

        <div className="pointer-events-auto flex shrink-0 items-center gap-1">
          <button
            type="button"
            data-interactive="true"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePause();
            }}
            aria-label={isPaused ? 'Play story' : 'Pause story'}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/65 active:scale-95"
          >
            {isPaused ? (
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            data-interactive="true"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMute();
            }}
            aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/65 active:scale-95"
          >
            {isMuted ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            data-interactive="true"
            onClick={(e) => {
              e.stopPropagation();
              onReplay();
            }}
            aria-label="Replay story"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full bg-black/45 text-white transition-colors hover:bg-black/65 active:scale-95"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
