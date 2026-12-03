import { useEffect, useRef, useState } from 'react';
import { motion, type PanInfo } from 'framer-motion';
import { Check, Download, RotateCcw } from 'lucide-react';
import { WRAPPED_DATA } from '../../data/wrappedData';
import { exportCardAsPng, fetchImageAsDataUrl } from '../../lib/exportCard';
import { getElapsedStats } from '../../lib/timeStats';

interface Slide15SummaryCardsProps {
  onReplay: () => void;
}

interface CardTheme {
  id: string;
  label: string;
  cardBg: string;
  ink: string;
  subInk: string;
  accent: string;
  patternClass: string;
  dotColor: string;
}

const CARD_THEMES: readonly CardTheme[] = [
  {
    id: 'yellow-checker',
    label: 'Yellow Checker',
    cardBg: '#F2F1EC',
    ink: '#141416',
    subInk: 'rgba(20, 20, 22, 0.72)',
    accent: '#E8C419',
    patternClass: 'opart-checker',
    dotColor: '#F5E628',
  },
  {
    id: 'periwinkle-stripes',
    label: 'Periwinkle Stripes',
    cardBg: '#1F1F22',
    ink: '#F2F1EC',
    subInk: 'rgba(242, 241, 236, 0.75)',
    accent: '#9D9BFF',
    patternClass: 'opart-stripes',
    dotColor: '#9D9BFF',
  },
  {
    id: 'coral-swirl',
    label: 'Coral Swirl',
    cardBg: '#F2F1EC',
    ink: '#141416',
    subInk: 'rgba(20, 20, 22, 0.72)',
    accent: '#FF4D2E',
    patternClass: 'opart-swirl',
    dotColor: '#FF4D2E',
  },
  {
    id: 'lime-dots',
    label: 'Lime Dots',
    cardBg: '#1F1F22',
    ink: '#F2F1EC',
    subInk: 'rgba(242, 241, 236, 0.75)',
    accent: '#A6E22E',
    patternClass: 'opart-dots',
    dotColor: '#A6E22E',
  },
] as const;

export function Slide15SummaryCards({ onReplay }: Slide15SummaryCardsProps) {
  const [themeIdx, setThemeIdx] = useState(0);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [heroSrc, setHeroSrc] = useState<string>(WRAPPED_DATA.heroPhoto.photo);
  const cardRef = useRef<HTMLDivElement | null>(null);

  // Pre-inline hero photo as a data URL on mount so iOS Safari already has it decoded before Save Card tap
  useEffect(() => {
    let active = true;
    void fetchImageAsDataUrl(WRAPPED_DATA.heroPhoto.photo).then((dataUrl) => {
      if (active && dataUrl) {
        setHeroSrc(dataUrl);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const theme = CARD_THEMES[themeIdx];
  const stats = getElapsedStats(WRAPPED_DATA.startIso, Date.now());

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -50) {
      setThemeIdx((prev) => (prev + 1) % CARD_THEMES.length);
    } else if (info.offset.x > 50) {
      setThemeIdx((prev) => (prev - 1 + CARD_THEMES.length) % CARD_THEMES.length);
    }
  };

  const handleSave = async () => {
    if (!cardRef.current || saveStatus === 'saving') return;
    setSaveStatus('saving');
    try {
      const result = await exportCardAsPng(
        cardRef.current,
        `${WRAPPED_DATA.exportFilenamePrefix}-${theme.id}.png`
      );
      setSaveStatus(result === 'cancelled' ? 'idle' : 'saved');
      if (result !== 'cancelled') {
        window.setTimeout(() => setSaveStatus('idle'), 2200);
      }
    } catch {
      setSaveStatus('error');
      window.setTimeout(() => setSaveStatus('idle'), 2600);
    }
  };

  return (
    <section className="safe-bottom relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-[#0D0D0F] px-4 pt-20 text-[#F2F1EC]">
      {/* Swipeable 2025 Spotify Wrapped Summary Card */}
      <motion.div
        data-interactive="true"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.28}
        onDragEnd={handleDragEnd}
        className="relative z-10 my-auto flex w-full max-w-[344px] flex-col items-center"
      >
        <div
          ref={cardRef}
          data-testid="summary-card"
          data-theme={theme.id}
          className="relative w-full overflow-hidden rounded-[20px] shadow-[0_24px_60px_rgba(0,0,0,0.7)] transition-colors duration-300"
          style={{ backgroundColor: theme.cardBg, color: theme.ink }}
        >
          {/* Subtle holographic collectible sheen on theme switch (ignored during PNG export) */}
          <motion.div
            key={`sheen-${theme.id}`}
            data-export-ignore="true"
            aria-hidden="true"
            initial={{ x: '-130%', opacity: 0.7 }}
            animate={{ x: '150%', opacity: 0 }}
            transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          />
          {/* Top patterned banner with giant vertical milestone and Hero Photo */}
          <div className={`relative flex items-center justify-end p-2.5 sm:p-3 ${theme.patternClass}`}>
            {/* Giant vertical milestone along left edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 select-none"
            >
              <span
                className="font-display block text-[4.15rem] leading-[0.8] tracking-tighter sm:text-[5rem]"
                style={{
                  color: theme.accent,
                  writingMode: 'vertical-rl',
                  transform: 'rotate(180deg)',
                  WebkitTextStroke: '2px #111113',
                }}
              >
                {WRAPPED_DATA.monthsaryNumber}
              </span>
            </div>

            {/* Square Hero Photo with caption pill */}
            <div className="relative ml-12 aspect-square w-[156px] overflow-hidden rounded-lg border-2 border-[#111113] bg-[#1C1C1E] shadow-[0_10px_24px_rgba(0,0,0,0.35)] min-[390px]:w-[186px] sm:w-[208px]">
              <img
                src={heroSrc}
                alt={`${WRAPPED_DATA.partnerName} and ${WRAPPED_DATA.senderName} hero photo`}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
              <span className="absolute right-2 bottom-2 whitespace-nowrap rounded-full bg-[#0D0D0F]/90 px-2.5 py-0.5 text-[11px] font-extrabold text-[#F2F1EC]">
                {WRAPPED_DATA.heroPhoto.caption}
              </span>
            </div>
          </div>

          {/* Two-column ranked lists matching Image 1 */}
          <div className="px-3.5 pt-2.5 pb-2.5 sm:px-4 sm:pt-3 sm:pb-3">
            <div className="grid grid-cols-2 gap-3 text-left">
              <div>
                <div
                  className="text-[10px] font-bold tracking-wide uppercase"
                  style={{ color: theme.subInk }}
                >
                  Top Food Spots
                </div>
                <ol className="mt-1 space-y-0.5 text-[11px] leading-tight font-extrabold sm:text-[11.5px]">
                  {WRAPPED_DATA.foodSpots.map((spot) => (
                    <li key={spot.name} className="truncate">
                      <span className="mr-1 opacity-65">{spot.rank}</span>
                      {spot.name}
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <div
                  className="text-[10px] font-bold tracking-wide uppercase"
                  style={{ color: theme.subInk }}
                >
                  Top Songs
                </div>
                <ol className="mt-1 space-y-0.5 text-[11px] leading-tight font-extrabold sm:text-[11.5px]">
                  {WRAPPED_DATA.tracks.map((track) => (
                    <li key={track.id} className="truncate">
                      <span className="mr-1 opacity-65">{track.rank}</span>
                      {track.title}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Bottom headline metrics */}
            <div className="mt-2.5 grid grid-cols-2 gap-3 text-left sm:mt-3">
              <div>
                <div
                  className="text-[10px] font-bold tracking-wide uppercase"
                  style={{ color: theme.subInk }}
                >
                  Minutes Together
                </div>
                <div className="tabular-nums font-display mt-0.5 text-lg leading-none sm:text-xl">
                  {stats.formattedMinutes}
                </div>
              </div>

              <div>
                <div
                  className="text-[10px] font-bold tracking-wide uppercase"
                  style={{ color: theme.subInk }}
                >
                  Couple Vibe
                </div>
                <div className="font-display mt-0.5 truncate text-base leading-none sm:text-lg">
                  {WRAPPED_DATA.coupleClub.shortName}
                </div>
              </div>
            </div>

            {/* Footer brand strip */}
            <div className="mt-2.5 flex items-center justify-between border-t border-current/12 pt-2 sm:mt-3">
              <span
                className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-display text-[9px]"
                style={{ backgroundColor: theme.ink, color: theme.cardBg }}
              >
                {WRAPPED_DATA.monthsaryNumber}
              </span>
              <span className="whitespace-nowrap text-[10px] font-extrabold tracking-widest uppercase">
                {WRAPPED_DATA.cardFooterLabel}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Theme dots + Actions */}
      <div className="relative z-10 mt-1.5 flex w-full max-w-[344px] flex-col items-center gap-1.5">
        {/* Theme switcher dots */}
        <div className="flex items-center gap-1" role="group" aria-label="Card themes">
          {CARD_THEMES.map((t, idx) => {
            const active = idx === themeIdx;
            return (
              <button
                key={t.id}
                type="button"
                data-interactive="true"
                aria-label={`${t.label} theme`}
                aria-pressed={active}
                onClick={() => setThemeIdx(idx)}
                className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full transition-transform active:scale-90"
              >
                <span
                  className={`h-4 w-4 rounded-full transition-all ${
                    active ? 'scale-125 ring-2 ring-white ring-offset-2 ring-offset-[#0D0D0F]' : 'opacity-65'
                  }`}
                  style={{ backgroundColor: t.dotColor }}
                />
              </button>
            );
          })}
        </div>

        {/* Save Card + Replay */}
        <div className="flex w-full items-center gap-2">
          <button
            type="button"
            data-interactive="true"
            onClick={handleSave}
            disabled={saveStatus === 'saving'}
            className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1ED760] px-5 py-2.5 font-heading text-sm font-extrabold text-[#0D0D0F] shadow-lg transition-transform hover:scale-[1.01] active:scale-95 disabled:opacity-70"
          >
            {saveStatus === 'saved' ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Saved!</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>
                  {saveStatus === 'saving'
                    ? 'Saving...'
                    : saveStatus === 'error'
                      ? 'Try Again'
                      : 'Save Card'}
                </span>
              </>
            )}
          </button>

          <button
            type="button"
            data-interactive="true"
            onClick={onReplay}
            aria-label="Replay from Beginning"
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-full bg-white/12 px-4 py-2.5 font-heading text-xs font-extrabold text-[#F2F1EC] ring-1 ring-white/20 transition-colors hover:bg-white/20 active:scale-95"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Replay</span>
          </button>
        </div>

        <p className="text-[11px] font-semibold text-[#F2F1EC]/65">
          {WRAPPED_DATA.nextChapterLabel}
        </p>
      </div>
    </section>
  );
}
