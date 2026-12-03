import { describe, expect, it } from 'vitest';
import { getElapsedStats } from './timeStats';
import {
  getInitialStoryStateFromSearch,
  INITIAL_STORY_STATE,
  SLIDE_CONFIGS,
  isStoryPaused,
  storyReducer,
} from './storyState';
import { getTrackForSlide } from './soundtrack';

describe('getElapsedStats', () => {
  it('computes exact 1-year numbers at 2026-12-04T19:30:00Z', () => {
    const target = Date.parse('2026-12-04T19:30:00Z');
    const stats = getElapsedStats('2025-12-04T19:30:00Z', target);
    expect(stats.days).toBe(365);
    expect(stats.hours).toBe(8760);
    expect(stats.minutes).toBe(525600);
    expect(stats.formattedMinutes).toBe('525,600');
  });

  it('clamps to zero if nowMs is before startIso', () => {
    const before = Date.parse('2025-12-01T00:00:00Z');
    const stats = getElapsedStats('2025-12-04T19:30:00Z', before);
    expect(stats.minutes).toBe(0);
    expect(stats.days).toBe(0);
  });
});

describe('storyReducer and SLIDE_CONFIGS', () => {
  it('defines 15 slides with manual advance on slides 1, 13, 14, 15 and disabled outer swipe on slides 13 & 15', () => {
    expect(SLIDE_CONFIGS).toHaveLength(15);
    expect(SLIDE_CONFIGS[0].durationMs).toBeNull();
    expect(SLIDE_CONFIGS[0].showHud).toBe(false);
    expect(SLIDE_CONFIGS[12].durationMs).toBeNull();
    expect(SLIDE_CONFIGS[12].allowSwipeNav).toBe(false);
    expect(SLIDE_CONFIGS[13].durationMs).toBeNull();
    expect(SLIDE_CONFIGS[14].durationMs).toBeNull();
    expect(SLIDE_CONFIGS[14].allowSwipeNav).toBe(false);
  });

  it('starts from Slide 1 into Slide 2, clamps at bounds, and clears interaction pause on slide change', () => {
    let s = storyReducer(INITIAL_STORY_STATE, { type: 'START' });
    expect(s.hasStarted).toBe(true);
    expect(s.currentIndex).toBe(1);

    s = storyReducer(s, { type: 'SET_INTERACTION_PAUSE', paused: true });
    expect(isStoryPaused(s)).toBe(true);

    s = storyReducer(s, { type: 'NEXT' });
    expect(s.currentIndex).toBe(2);
    expect(s.isInteractionPaused).toBe(false);

    s = storyReducer(s, { type: 'GOTO', index: 99 });
    expect(s.currentIndex).toBe(14);
    s = storyReducer(s, { type: 'NEXT' });
    expect(s.currentIndex).toBe(14);
  });

  it('keeps manual pause intact when hold pause releases and resets cleanly on REPLAY', () => {
    let s = storyReducer(INITIAL_STORY_STATE, { type: 'START' });
    s = storyReducer(s, { type: 'TOGGLE_PAUSE' });
    s = storyReducer(s, { type: 'SET_HOLD_PAUSE', paused: true });
    s = storyReducer(s, { type: 'SET_HOLD_PAUSE', paused: false });
    expect(isStoryPaused(s)).toBe(true);

    s = storyReducer(s, { type: 'REPLAY' });
    expect(s.currentIndex).toBe(1);
    expect(s.hasStarted).toBe(true);
    expect(isStoryPaused(s)).toBe(false);
  });

  it('supports ?slide=1..15 deep-linking for slide previewing and ignores invalid values', () => {
    expect(getInitialStoryStateFromSearch('')).toEqual(INITIAL_STORY_STATE);
    expect(getInitialStoryStateFromSearch('?slide=99')).toEqual(INITIAL_STORY_STATE);
    const s15 = getInitialStoryStateFromSearch('?slide=15');
    expect(s15.currentIndex).toBe(14);
    expect(s15.hasStarted).toBe(true);
    expect(s15.isManualPaused).toBe(true);
  });
});

describe('getTrackForSlide', () => {
  it('maps chapters to the 5 songs and honors Slide 12 interactive override', () => {
    expect(getTrackForSlide(0).title).toBe('Electric Love');
    expect(getTrackForSlide(3).title).toBe('Coffee');
    expect(getTrackForSlide(6).title).toBe('golden hour');
    expect(getTrackForSlide(10).title).toBe('Electric Love');
    expect(getTrackForSlide(11, 'track-3').title).toBe('Best Part (feat. Daniel Caesar)');
    expect(getTrackForSlide(12).title).toBe('Lovers Rock');
    expect(getTrackForSlide(14).title).toBe('Best Part (feat. Daniel Caesar)');
  });
});
