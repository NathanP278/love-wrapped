import { useEffect, useRef } from 'react';
import type { TrackItem } from '../data/wrappedData';
import { isStoryPaused, type SlideConfig, type StoryState } from '../lib/storyState';
import { TopHud } from './TopHud';

interface StoryShellProps {
  slide: SlideConfig;
  slides: readonly SlideConfig[];
  state: StoryState;
  activeTrack: TrackItem | null;
  isMuted: boolean;
  onNext: () => void;
  onPrev: () => void;
  onTogglePause: () => void;
  onHoldPauseChange: (paused: boolean) => void;
  onToggleMute: () => void;
  onReplay: () => void;
  children: React.ReactNode;
}

const HOLD_THRESHOLD_MS = 180;
const SWIPE_THRESHOLD_PX = 48;

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest('button, a, input, select, textarea, [data-interactive="true"]')
  );
}

export function StoryShell({
  slide,
  slides,
  state,
  activeTrack,
  isMuted,
  onNext,
  onPrev,
  onTogglePause,
  onHoldPauseChange,
  onToggleMute,
  onReplay,
  children,
}: StoryShellProps) {
  const paused = isStoryPaused(state);
  const initialFill = slide.durationMs === null ? 1 : 0;

  const stageRef = useRef<HTMLDivElement | null>(null);
  const activeBarRef = useRef<HTMLDivElement | null>(null);
  const pointerDownRef = useRef<{
    x: number;
    y: number;
    time: number;
    isHold: boolean;
    ignored: boolean;
  } | null>(null);
  const holdTimerRef = useRef<number | null>(null);

  const elapsedRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);
  const onNextRef = useRef(onNext);
  onNextRef.current = onNext;

  // Reset progress bar directly via ref whenever slide changes (0 React re-renders per frame)
  useEffect(() => {
    elapsedRef.current = 0;
    lastFrameRef.current = null;
    if (activeBarRef.current) {
      activeBarRef.current.style.transform = `scaleX(${slide.durationMs === null ? 1 : 0})`;
    }
  }, [slide.index, slide.durationMs]);

  // Smooth rAF auto-advance loop mutating DOM transform directly (zero 60fps React re-renders)
  useEffect(() => {
    if (slide.durationMs === null || paused || !state.hasStarted) {
      lastFrameRef.current = null;
      return;
    }

    const duration = slide.durationMs;
    let rafId = 0;

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const delta = Math.min(100, now - lastFrameRef.current);
      lastFrameRef.current = now;
      elapsedRef.current += delta;

      const ratio = Math.min(1, elapsedRef.current / duration);
      if (activeBarRef.current) {
        activeBarRef.current.style.transform = `scaleX(${ratio})`;
      }

      if (ratio >= 1) {
        onNextRef.current();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [slide.index, slide.durationMs, paused, state.hasStarted]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!state.hasStarted) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onPrev();
      } else if (e.key === ' ') {
        if (isInteractiveTarget(e.target)) return;
        e.preventDefault();
        onTogglePause();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        onToggleMute();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.hasStarted, onNext, onPrev, onTogglePause, onToggleMute]);

  const clearHoldTimer = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!state.hasStarted) return;
    if (isInteractiveTarget(e.target)) {
      pointerDownRef.current = {
        x: e.clientX,
        y: e.clientY,
        time: performance.now(),
        isHold: false,
        ignored: true,
      };
      return;
    }

    pointerDownRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: performance.now(),
      isHold: false,
      ignored: false,
    };

    clearHoldTimer();
    holdTimerRef.current = window.setTimeout(() => {
      if (pointerDownRef.current && !pointerDownRef.current.ignored) {
        pointerDownRef.current.isHold = true;
        onHoldPauseChange(true);
      }
    }, HOLD_THRESHOLD_MS);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    clearHoldTimer();
    const down = pointerDownRef.current;
    pointerDownRef.current = null;

    if (!state.hasStarted || !down || down.ignored) return;

    if (down.isHold) {
      onHoldPauseChange(false);
      return;
    }

    const dx = e.clientX - down.x;
    const dy = e.clientY - down.y;

    // Horizontal swipe
    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (!slide.allowSwipeNav) return;
      if (dx < 0) onNext();
      else onPrev();
      return;
    }

    // Ignore vertical scrolls
    if (Math.abs(dy) > 28) return;

    // Left 30% / Right 70% tap zones
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / Math.max(1, rect.width);

    if (relX < 0.3) {
      onPrev();
    } else {
      onNext();
    }
  };

  const handlePointerCancel = () => {
    clearHoldTimer();
    if (pointerDownRef.current?.isHold) {
      onHoldPauseChange(false);
    }
    pointerDownRef.current = null;
  };

  return (
    <div
      className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#08080A] sm:p-4"
      style={{
        backgroundImage: `radial-gradient(circle at 50% 45%, ${slide.ambientGlow}28 0%, #08080A 68%)`,
      }}
    >
      <main
        ref={stageRef}
        data-testid="story-stage"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onPointerLeave={handlePointerCancel}
        onContextMenu={(e) => e.preventDefault()}
        className="relative h-[100dvh] w-full select-none overflow-hidden bg-[#0D0D0F] touch-manipulation sm:h-[min(92dvh,840px)] sm:max-w-[420px] sm:rounded-[34px] sm:border sm:border-white/15 sm:shadow-[0_28px_80px_rgba(0,0,0,0.75)]"
      >
        {slide.showHud && (
          <TopHud
            slides={slides}
            currentIndex={state.currentIndex}
            activeBarRef={activeBarRef}
            initialFill={initialFill}
            activeTrack={activeTrack}
            isPaused={paused}
            isMuted={isMuted}
            onTogglePause={onTogglePause}
            onToggleMute={onToggleMute}
            onReplay={onReplay}
          />
        )}

        <div className="relative h-full w-full">{children}</div>
      </main>
    </div>
  );
}
