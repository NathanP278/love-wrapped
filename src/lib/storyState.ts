export type VisualEra = 'neon-2024' | 'radial-2023' | 'opart-2025' | 'romantic';

export interface SlideConfig {
  id: string;
  index: number;
  title: string;
  era: VisualEra;
  durationMs: number | null;
  trackId: string;
  allowSwipeNav: boolean;
  showHud: boolean;
  ambientGlow: string;
}

export const SLIDE_CONFIGS: readonly SlideConfig[] = [
  {
    id: 'launch',
    index: 0,
    title: 'Welcome',
    era: 'neon-2024',
    durationMs: null,
    trackId: 'track-1',
    allowSwipeNav: false,
    showHud: false,
    ambientGlow: '#FF2E88',
  },
  {
    id: 'time-receipt',
    index: 1,
    title: 'Minutes Together',
    era: 'neon-2024',
    durationMs: 7500,
    trackId: 'track-1',
    allowSwipeNav: true,
    showHud: true,
    ambientGlow: '#FF2E88',
  },
  {
    id: 'biggest-day',
    index: 2,
    title: 'Your Biggest Day',
    era: 'neon-2024',
    durationMs: 7500,
    trackId: 'track-1',
    allowSwipeNav: true,
    showHud: true,
    ambientGlow: '#19D3A2',
  },
  {
    id: 'food-spots',
    index: 3,
    title: 'Top 5 Food Spots',
    era: 'neon-2024',
    durationMs: 8500,
    trackId: 'track-5',
    allowSwipeNav: true,
    showHud: true,
    ambientGlow: '#F5E628',
  },
  {
    id: 'peak-months',
    index: 4,
    title: 'Peak Month Moments',
    era: 'radial-2023',
    durationMs: 9500,
    trackId: 'track-5',
    allowSwipeNav: true,
    showHud: true,
    ambientGlow: '#19D3A2',
  },
  {
    id: 'eras-intro',
    index: 5,
    title: 'Relationship Evolution',
    era: 'neon-2024',
    durationMs: 3500,
    trackId: 'track-2',
    allowSwipeNav: true,
    showHud: true,
    ambientGlow: '#9D9BFF',
  },
  {
    id: 'relationship-eras',
    index: 6,
    title: 'Relationship Eras',
    era: 'neon-2024',
    durationMs: 9500,
    trackId: 'track-2',
    allowSwipeNav: true,
    showHud: true,
    ambientGlow: '#FF4D2E',
  },
  {
    id: 'breakdown',
    index: 7,
    title: 'Relationship Breakdown',
    era: 'opart-2025',
    durationMs: 8500,
    trackId: 'track-2',
    allowSwipeNav: true,
    showHud: true,
    ambientGlow: '#A6E22E',
  },
  {
    id: 'couple-club',
    index: 8,
    title: 'Couple Club',
    era: 'opart-2025',
    durationMs: 8000,
    trackId: 'track-2',
    allowSwipeNav: true,
    showHud: true,
    ambientGlow: '#9D9BFF',
  },
  {
    id: 'soundtrack-tease',
    index: 9,
    title: 'Soundtrack Tease',
    era: 'neon-2024',
    durationMs: 3500,
    trackId: 'track-1',
    allowSwipeNav: true,
    showHud: true,
    ambientGlow: '#FF4D2E',
  },
  {
    id: 'top-song',
    index: 10,
    title: 'Our #1 Song',
    era: 'neon-2024',
    durationMs: 7500,
    trackId: 'track-1',
    allowSwipeNav: true,
    showHud: true,
    ambientGlow: '#FF4D2E',
  },
  {
    id: 'top-songs-list',
    index: 11,
    title: 'Top 5 Shared Songs',
    era: 'neon-2024',
    durationMs: 9000,
    trackId: 'track-1',
    allowSwipeNav: true,
    showHud: true,
    ambientGlow: '#E63329',
  },
  {
    id: 'photo-stack',
    index: 12,
    title: 'Favorite Moments',
    era: 'opart-2025',
    durationMs: null,
    trackId: 'track-4',
    allowSwipeNav: false,
    showHud: true,
    ambientGlow: '#A6E22E',
  },
  {
    id: 'love-note',
    index: 13,
    title: 'Closing Note',
    era: 'romantic',
    durationMs: null,
    trackId: 'track-3',
    allowSwipeNav: true,
    showHud: true,
    ambientGlow: '#FF2E88',
  },
  {
    id: 'summary-cards',
    index: 14,
    title: 'Summary Cards',
    era: 'opart-2025',
    durationMs: null,
    trackId: 'track-3',
    allowSwipeNav: false,
    showHud: true,
    ambientGlow: '#9D9BFF',
  },
] as const;

export interface StoryState {
  currentIndex: number;
  hasStarted: boolean;
  isManualPaused: boolean;
  isHoldPaused: boolean;
  isInteractionPaused: boolean;
  direction: 1 | -1;
}

export type StoryAction =
  | { type: 'START' }
  | { type: 'NEXT' }
  | { type: 'PREV' }
  | { type: 'GOTO'; index: number }
  | { type: 'TOGGLE_PAUSE' }
  | { type: 'SET_HOLD_PAUSE'; paused: boolean }
  | { type: 'SET_INTERACTION_PAUSE'; paused: boolean }
  | { type: 'REPLAY' };

export const INITIAL_STORY_STATE: StoryState = {
  currentIndex: 0,
  hasStarted: false,
  isManualPaused: false,
  isHoldPaused: false,
  isInteractionPaused: false,
  direction: 1,
};

const MAX_INDEX = SLIDE_CONFIGS.length - 1;

function clampIndex(index: number): number {
  return Math.max(0, Math.min(MAX_INDEX, index));
}

export function getInitialStoryStateFromSearch(search: string): StoryState {
  const params = new URLSearchParams(search);
  const raw = params.get('slide');
  if (!raw) return INITIAL_STORY_STATE;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed < 1 || parsed > SLIDE_CONFIGS.length) {
    return INITIAL_STORY_STATE;
  }
  const index = parsed - 1;
  if (index === 0) return INITIAL_STORY_STATE;
  return {
    currentIndex: index,
    hasStarted: true,
    isManualPaused: true,
    isHoldPaused: false,
    isInteractionPaused: false,
    direction: 1,
  };
}

export function isStoryPaused(state: StoryState): boolean {
  return state.isManualPaused || state.isHoldPaused || state.isInteractionPaused;
}

export function storyReducer(state: StoryState, action: StoryAction): StoryState {
  switch (action.type) {
    case 'START':
      return {
        ...state,
        hasStarted: true,
        currentIndex: 1,
        direction: 1,
        isManualPaused: false,
        isHoldPaused: false,
        isInteractionPaused: false,
      };
    case 'NEXT': {
      const nextIndex = clampIndex(state.currentIndex + 1);
      if (nextIndex === state.currentIndex) return state;
      return {
        ...state,
        currentIndex: nextIndex,
        direction: 1,
        isInteractionPaused: false,
      };
    }
    case 'PREV': {
      const minIndex = state.hasStarted ? 1 : 0;
      const prevIndex = Math.max(minIndex, state.currentIndex - 1);
      if (prevIndex === state.currentIndex) return state;
      return {
        ...state,
        currentIndex: prevIndex,
        direction: -1,
        isInteractionPaused: false,
      };
    }
    case 'GOTO': {
      const target = clampIndex(action.index);
      return {
        ...state,
        hasStarted: target > 0 ? true : state.hasStarted,
        currentIndex: target,
        direction: target >= state.currentIndex ? 1 : -1,
        isInteractionPaused: false,
      };
    }
    case 'TOGGLE_PAUSE':
      return {
        ...state,
        isManualPaused: !state.isManualPaused,
      };
    case 'SET_HOLD_PAUSE':
      return {
        ...state,
        isHoldPaused: action.paused,
      };
    case 'SET_INTERACTION_PAUSE':
      return {
        ...state,
        isInteractionPaused: action.paused,
      };
    case 'REPLAY':
      return {
        currentIndex: 1,
        hasStarted: true,
        isManualPaused: false,
        isHoldPaused: false,
        isInteractionPaused: false,
        direction: -1,
      };
    default:
      return state;
  }
}
