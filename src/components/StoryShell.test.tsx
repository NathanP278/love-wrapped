import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { WRAPPED_DATA } from '../data/wrappedData';
import { INITIAL_STORY_STATE, SLIDE_CONFIGS } from '../lib/storyState';
import { StoryShell } from './StoryShell';

function renderShell(overrides?: Partial<React.ComponentProps<typeof StoryShell>>) {
  const onNext = vi.fn();
  const onPrev = vi.fn();
  const onTogglePause = vi.fn();
  const onHoldPauseChange = vi.fn();
  const onToggleMute = vi.fn();
  const onReplay = vi.fn();

  const slide = overrides?.slide ?? SLIDE_CONFIGS[1];
  const state = overrides?.state ?? { ...INITIAL_STORY_STATE, hasStarted: true, currentIndex: 1 };

  const utils = render(
    <StoryShell
      slide={slide}
      slides={SLIDE_CONFIGS}
      state={state}
      activeTrack={WRAPPED_DATA.tracks[0]}
      isMuted={false}
      onNext={onNext}
      onPrev={onPrev}
      onTogglePause={onTogglePause}
      onHoldPauseChange={onHoldPauseChange}
      onToggleMute={onToggleMute}
      onReplay={onReplay}
      {...overrides}
    >
      <div>
        <h1>Test Slide</h1>
        <button type="button">Interactive Control</button>
        <div data-interactive="true">Interactive Box</div>
      </div>
    </StoryShell>
  );

  const stage = screen.getByTestId('story-stage');
  vi.spyOn(stage, 'getBoundingClientRect').mockReturnValue({
    left: 0,
    top: 0,
    width: 400,
    height: 800,
    right: 400,
    bottom: 800,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  });

  return {
    ...utils,
    stage,
    onNext,
    onPrev,
    onTogglePause,
    onHoldPauseChange,
    onToggleMute,
    onReplay,
  };
}

describe('StoryShell', () => {
  it('advances on right 70% tap and goes back on left 30% tap', () => {
    const { stage, onNext, onPrev } = renderShell();

    fireEvent.pointerDown(stage, { clientX: 320, clientY: 400, pointerId: 1 });
    fireEvent.pointerUp(stage, { clientX: 320, clientY: 400, pointerId: 1 });
    expect(onNext).toHaveBeenCalledTimes(1);

    fireEvent.pointerDown(stage, { clientX: 60, clientY: 400, pointerId: 1 });
    fireEvent.pointerUp(stage, { clientX: 60, clientY: 400, pointerId: 1 });
    expect(onPrev).toHaveBeenCalledTimes(1);
  });

  it('does not trigger slide navigation when tapping interactive children', () => {
    const { onNext, onPrev } = renderShell();
    const btn = screen.getByRole('button', { name: 'Interactive Control' });
    const box = screen.getByText('Interactive Box');

    fireEvent.pointerDown(btn, { clientX: 320, clientY: 400, pointerId: 1 });
    fireEvent.pointerUp(btn, { clientX: 320, clientY: 400, pointerId: 1 });
    fireEvent.pointerDown(box, { clientX: 320, clientY: 400, pointerId: 1 });
    fireEvent.pointerUp(box, { clientX: 320, clientY: 400, pointerId: 1 });

    expect(onNext).not.toHaveBeenCalled();
    expect(onPrev).not.toHaveBeenCalled();
  });

  it('handles keyboard shortcuts ArrowRight, ArrowLeft, Space, and M', () => {
    const { onNext, onPrev, onTogglePause, onToggleMute } = renderShell();

    fireEvent.keyDown(window, { key: 'ArrowRight' });
    fireEvent.keyDown(window, { key: 'ArrowLeft' });
    fireEvent.keyDown(window, { key: ' ' });
    fireEvent.keyDown(window, { key: 'm' });

    expect(onNext).toHaveBeenCalledTimes(1);
    expect(onPrev).toHaveBeenCalledTimes(1);
    expect(onTogglePause).toHaveBeenCalledTimes(1);
    expect(onToggleMute).toHaveBeenCalledTimes(1);
  });

  it('renders accessible 44px HUD buttons without conflicting aria-pressed', () => {
    renderShell();
    const pauseBtn = screen.getByRole('button', { name: 'Pause story' });
    const muteBtn = screen.getByRole('button', { name: 'Mute audio' });
    const replayBtn = screen.getByRole('button', { name: 'Replay story' });

    expect(pauseBtn).not.toHaveAttribute('aria-pressed');
    expect(pauseBtn.className).toContain('min-w-[44px]');
    expect(muteBtn.className).toContain('min-w-[44px]');
    expect(replayBtn.className).toContain('min-w-[44px]');
  });

  it('honors horizontal swipes only when allowSwipeNav is true', () => {
    const enabled = renderShell({ slide: SLIDE_CONFIGS[1] });
    fireEvent.pointerDown(enabled.stage, { clientX: 300, clientY: 400, pointerId: 1 });
    fireEvent.pointerUp(enabled.stage, { clientX: 150, clientY: 405, pointerId: 1 });
    expect(enabled.onNext).toHaveBeenCalledTimes(1);
    enabled.unmount();

    const disabled = renderShell({ slide: SLIDE_CONFIGS[12] });
    fireEvent.pointerDown(disabled.stage, { clientX: 300, clientY: 400, pointerId: 1 });
    fireEvent.pointerUp(disabled.stage, { clientX: 150, clientY: 405, pointerId: 1 });
    expect(disabled.onNext).not.toHaveBeenCalled();
  });

  it('releases hold-pause if pointer leaves the stage while holding', () => {
    vi.useFakeTimers();
    try {
      const { stage, onHoldPauseChange } = renderShell();
      fireEvent.pointerDown(stage, { clientX: 200, clientY: 400, pointerId: 1 });
      vi.advanceTimersByTime(220);
      expect(onHoldPauseChange).toHaveBeenCalledWith(true);

      fireEvent.pointerLeave(stage, { pointerId: 1 });
      expect(onHoldPauseChange).toHaveBeenLastCalledWith(false);
    } finally {
      vi.useRealTimers();
    }
  });
});
