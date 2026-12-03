import { useCallback, useEffect, useRef, useState } from 'react';
import type { TrackItem } from '../data/wrappedData';

export interface AudioEngineControls {
  activeTrack: TrackItem | null;
  isMuted: boolean;
  isPlaying: boolean;
  unlockAndPlay: (track: TrackItem) => void;
  switchTrack: (track: TrackItem) => void;
  toggleMute: () => void;
}

const CROSSFADE_MS = 600;
const TARGET_VOLUME = 0.78;

const LOCAL_AUDIO_FILES = import.meta.glob('/public/audio/*.{mp3,m4a,ogg}', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function resolveTrackSrc(track: TrackItem): string {
  const localKey = `/public${track.localSrc}`;
  if (LOCAL_AUDIO_FILES[localKey]) {
    return track.localSrc;
  }
  return track.previewUrl;
}

function safeSetVolume(audio: HTMLAudioElement, value: number): boolean {
  const clamped = Math.max(0, Math.min(1, value));
  try {
    audio.volume = clamped;
    return Math.abs(audio.volume - clamped) < 0.05;
  } catch {
    return false;
  }
}

export function useAudioEngine(initialTrack: TrackItem): AudioEngineControls {
  const [activeTrack, setActiveTrack] = useState<TrackItem | null>(initialTrack);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const decksRef = useRef<[HTMLAudioElement, HTMLAudioElement] | null>(null);
  const activeDeckIdxRef = useRef<0 | 1>(0);
  const activeTrackIdRef = useRef<string | null>(null);
  const unlockedRef = useRef(false);
  const mutedRef = useRef(false);
  const fadeRafRef = useRef<number | null>(null);

  const ensureDecks = useCallback((): [HTMLAudioElement, HTMLAudioElement] => {
    if (!decksRef.current) {
      const a = new Audio();
      const b = new Audio();
      for (const deck of [a, b]) {
        deck.loop = true;
        deck.preload = 'auto';
        deck.muted = mutedRef.current;
      }
      decksRef.current = [a, b];
    }
    return decksRef.current;
  }, []);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null && typeof cancelAnimationFrame !== 'undefined') {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const attachFallback = useCallback((deck: HTMLAudioElement, track: TrackItem) => {
    deck.onerror = () => {
      if (deck.src && deck.src !== track.previewUrl) {
        deck.src = track.previewUrl;
        void Promise.resolve(deck.play()).catch(() => undefined);
      }
    };
  }, []);

  const unlockAndPlay = useCallback(
    (track: TrackItem) => {
      cancelFade();
      const [deckA, deckB] = ensureDecks();
      unlockedRef.current = true;
      activeDeckIdxRef.current = 0;
      activeTrackIdRef.current = track.id;

      attachFallback(deckA, track);
      deckA.src = resolveTrackSrc(track);
      deckA.muted = mutedRef.current;
      safeSetVolume(deckA, TARGET_VOLUME);

      // Prime deckB synchronously inside user gesture so iOS Safari grants playback permission
      deckB.muted = true;
      safeSetVolume(deckB, 0);
      void Promise.resolve(deckB.play())
        .then(() => {
          if (activeDeckIdxRef.current === 0) {
            deckB.pause();
            deckB.muted = mutedRef.current;
          }
        })
        .catch(() => {
          deckB.pause();
          deckB.muted = mutedRef.current;
        });

      setActiveTrack(track);
      setIsPlaying(true);

      void Promise.resolve(deckA.play()).catch(() => {
        setIsPlaying(false);
      });
    },
    [attachFallback, cancelFade, ensureDecks]
  );

  const switchTrack = useCallback(
    (track: TrackItem) => {
      setActiveTrack(track);
      if (!unlockedRef.current) {
        return;
      }
      if (activeTrackIdRef.current === track.id) {
        return;
      }

      cancelFade();
      const decks = ensureDecks();
      const prevIdx = activeDeckIdxRef.current;
      const nextIdx: 0 | 1 = prevIdx === 0 ? 1 : 0;
      const outgoing = decks[prevIdx];
      const incoming = decks[nextIdx];

      activeDeckIdxRef.current = nextIdx;
      activeTrackIdRef.current = track.id;

      attachFallback(incoming, track);
      incoming.src = resolveTrackSrc(track);
      incoming.currentTime = 0;
      incoming.muted = mutedRef.current;

      const canFade = safeSetVolume(incoming, 0);
      setIsPlaying(!mutedRef.current);

      if (!canFade || typeof requestAnimationFrame === 'undefined') {
        outgoing.pause();
        safeSetVolume(incoming, TARGET_VOLUME);
        void Promise.resolve(incoming.play()).catch(() => {
          setIsPlaying(false);
        });
        return;
      }

      void Promise.resolve(incoming.play()).catch(() => {
        setIsPlaying(false);
      });

      const start = performance.now();
      const startOutVol = outgoing.volume;

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / CROSSFADE_MS);
        const eased = 1 - (1 - progress) * (1 - progress);
        safeSetVolume(incoming, TARGET_VOLUME * eased);
        safeSetVolume(outgoing, startOutVol * (1 - eased));

        if (progress < 1) {
          fadeRafRef.current = requestAnimationFrame(tick);
        } else {
          outgoing.pause();
          fadeRafRef.current = null;
        }
      };

      fadeRafRef.current = requestAnimationFrame(tick);
    },
    [attachFallback, cancelFade, ensureDecks]
  );

  const toggleMute = useCallback(() => {
    const nextMuted = !mutedRef.current;
    mutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    const decks = decksRef.current;
    if (!decks) return;

    for (const deck of decks) {
      deck.muted = nextMuted;
    }

    if (!nextMuted && unlockedRef.current) {
      const current = decks[activeDeckIdxRef.current];
      if (current.paused && current.src) {
        void Promise.resolve(current.play()).catch(() => undefined);
      }
      setIsPlaying(true);
    } else if (nextMuted) {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    const handleVisibility = () => {
      const decks = decksRef.current;
      if (!decks || !unlockedRef.current) return;
      const current = decks[activeDeckIdxRef.current];

      if (document.hidden) {
        decks[0].pause();
        decks[1].pause();
        setIsPlaying(false);
      } else if (!mutedRef.current && current.src) {
        void Promise.resolve(current.play())
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  useEffect(() => {
    return () => {
      cancelFade();
      if (decksRef.current) {
        decksRef.current[0].pause();
        decksRef.current[1].pause();
      }
    };
  }, [cancelFade]);

  return {
    activeTrack,
    isMuted,
    isPlaying,
    unlockAndPlay,
    switchTrack,
    toggleMute,
  };
}
