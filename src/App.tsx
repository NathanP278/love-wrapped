import { useCallback, useEffect, useReducer, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { WRAPPED_DATA, type TrackItem } from './data/wrappedData';
import { useAudioEngine } from './hooks/useAudioEngine';
import { useImagePreloader } from './hooks/useImagePreloader';
import { getTrackForSlide } from './lib/soundtrack';
import {
  getInitialStoryStateFromSearch,
  SLIDE_CONFIGS,
  storyReducer,
} from './lib/storyState';
import { StoryShell } from './components/StoryShell';
import { Slide01Launch } from './components/slides/Slide01Launch';
import { Slide02TimeReceipt } from './components/slides/Slide02TimeReceipt';
import { Slide03BiggestDay } from './components/slides/Slide03BiggestDay';
import { Slide04FoodSpots } from './components/slides/Slide04FoodSpots';
import { Slide05PeakMonths } from './components/slides/Slide05PeakMonths';
import { Slide06ErasIntro } from './components/slides/Slide06ErasIntro';
import { Slide07Eras } from './components/slides/Slide07Eras';
import { Slide08Breakdown } from './components/slides/Slide08Breakdown';
import { Slide09CoupleClub } from './components/slides/Slide09CoupleClub';
import { Slide10SoundtrackTease } from './components/slides/Slide10SoundtrackTease';
import { Slide11TopSong } from './components/slides/Slide11TopSong';
import { Slide12TopSongsList } from './components/slides/Slide12TopSongsList';
import { Slide13PhotoStack } from './components/slides/Slide13PhotoStack';
import { Slide14LoveNote } from './components/slides/Slide14LoveNote';
import { Slide15SummaryCards } from './components/slides/Slide15SummaryCards';

export default function App() {
  const [state, dispatch] = useReducer(
    storyReducer,
    undefined,
    () =>
      getInitialStoryStateFromSearch(
        typeof window !== 'undefined' ? window.location.search : ''
      )
  );
  const [overrideTrackId, setOverrideTrackId] = useState<string | null>(null);

  const currentSlide = SLIDE_CONFIGS[state.currentIndex];
  const targetTrack = getTrackForSlide(state.currentIndex, overrideTrackId);

  const audio = useAudioEngine(WRAPPED_DATA.tracks[0]);
  useImagePreloader(state.currentIndex);

  // Clear Slide 12 interactive track override when navigating away from Slide 12
  useEffect(() => {
    if (state.currentIndex !== 11 && overrideTrackId !== null) {
      setOverrideTrackId(null);
    }
  }, [state.currentIndex, overrideTrackId]);

  // Crossfade soundtrack whenever the target chapter track changes
  useEffect(() => {
    if (!state.hasStarted) return;
    audio.switchTrack(targetTrack);
  }, [state.hasStarted, targetTrack, audio.switchTrack]);

  const handleStart = useCallback(() => {
    const openerTrack = getTrackForSlide(1);
    audio.unlockAndPlay(openerTrack);
    dispatch({ type: 'START' });
  }, [audio.unlockAndPlay]);

  const handleNext = useCallback(() => dispatch({ type: 'NEXT' }), []);
  const handlePrev = useCallback(() => dispatch({ type: 'PREV' }), []);
  const handleTogglePause = useCallback(() => dispatch({ type: 'TOGGLE_PAUSE' }), []);
  const handleHoldPause = useCallback(
    (paused: boolean) => dispatch({ type: 'SET_HOLD_PAUSE', paused }),
    []
  );
  const handleReplay = useCallback(() => {
    setOverrideTrackId(null);
    dispatch({ type: 'REPLAY' });
  }, []);

  const handlePreviewTrack = useCallback(
    (track: TrackItem) => {
      setOverrideTrackId(track.id);
      dispatch({ type: 'SET_INTERACTION_PAUSE', paused: true });
      audio.switchTrack(track);
    },
    [audio.switchTrack]
  );

  const renderSlide = () => {
    switch (state.currentIndex) {
      case 0:
        return <Slide01Launch onStart={handleStart} />;
      case 1:
        return <Slide02TimeReceipt />;
      case 2:
        return <Slide03BiggestDay />;
      case 3:
        return <Slide04FoodSpots />;
      case 4:
        return <Slide05PeakMonths />;
      case 5:
        return <Slide06ErasIntro />;
      case 6:
        return <Slide07Eras />;
      case 7:
        return <Slide08Breakdown />;
      case 8:
        return <Slide09CoupleClub />;
      case 9:
        return <Slide10SoundtrackTease />;
      case 10:
        return <Slide11TopSong />;
      case 11:
        return (
          <Slide12TopSongsList
            activeTrackId={audio.activeTrack?.id ?? null}
            onPreviewTrack={handlePreviewTrack}
          />
        );
      case 12:
        return <Slide13PhotoStack onContinue={handleNext} />;
      case 13:
        return <Slide14LoveNote onContinue={handleNext} />;
      case 14:
        return <Slide15SummaryCards onReplay={handleReplay} />;
      default:
        return <Slide01Launch onStart={handleStart} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <StoryShell
        slide={currentSlide}
        slides={SLIDE_CONFIGS}
        state={state}
        activeTrack={audio.activeTrack}
        isMuted={audio.isMuted}
        onNext={handleNext}
        onPrev={handlePrev}
        onTogglePause={handleTogglePause}
        onHoldPauseChange={handleHoldPause}
        onToggleMute={audio.toggleMute}
        onReplay={handleReplay}
      >
        <motion.div
          key={currentSlide.id}
          initial={{ opacity: 0.4, x: state.direction * 22 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full"
        >
          {renderSlide()}
        </motion.div>
      </StoryShell>
    </MotionConfig>
  );
}
