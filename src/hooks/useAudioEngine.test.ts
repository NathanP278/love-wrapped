import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { WRAPPED_DATA } from '../data/wrappedData';
import { useAudioEngine } from './useAudioEngine';

interface MockAudioInstance {
  src: string;
  loop: boolean;
  muted: boolean;
  preload: string;
  currentTime: number;
  paused: boolean;
  volume: number;
  play: ReturnType<typeof vi.fn>;
  pause: ReturnType<typeof vi.fn>;
  load: ReturnType<typeof vi.fn>;
  onerror: (() => void) | null;
}

describe('useAudioEngine', () => {
  let instances: MockAudioInstance[] = [];
  let volumeThrows = false;
  let volumeSilentNoop = false;
  let rejectPlay = false;

  beforeEach(() => {
    instances = [];
    volumeThrows = false;
    volumeSilentNoop = false;
    rejectPlay = false;

    class FakeAudio {
      src = '';
      loop = false;
      muted = false;
      preload = '';
      currentTime = 0;
      paused = true;
      onerror: (() => void) | null = null;
      private _vol = 1;

      play = vi.fn(() => {
        if (rejectPlay) {
          return Promise.reject(new Error('Autoplay blocked'));
        }
        this.paused = false;
        return Promise.resolve();
      });

      pause = vi.fn(() => {
        this.paused = true;
      });

      load = vi.fn();

      get volume() {
        return this._vol;
      }

      set volume(v: number) {
        if (volumeThrows) {
          throw new TypeError('Read-only volume on iOS');
        }
        if (volumeSilentNoop) {
          return;
        }
        this._vol = v;
      }

      constructor() {
        instances.push(this as unknown as MockAudioInstance);
      }
    }

    vi.stubGlobal('Audio', FakeAudio);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('unlocks synchronously inside click handler and survives read-only volume on iOS', () => {
    volumeThrows = true;
    const track1 = WRAPPED_DATA.tracks[0];
    const { result } = renderHook(() => useAudioEngine(track1));

    act(() => {
      result.current.unlockAndPlay(track1);
    });

    expect(instances).toHaveLength(2);
    expect(instances[0].play).toHaveBeenCalledTimes(1);
    expect(result.current.activeTrack?.id).toBe(track1.id);
    expect(result.current.isPlaying).toBe(true);
  });

  it('cross-switches tracks without re-triggering play on the same track', () => {
    const [track1, track2] = WRAPPED_DATA.tracks;
    const { result } = renderHook(() => useAudioEngine(track1));

    act(() => {
      result.current.unlockAndPlay(track1);
    });
    expect(instances[0].play).toHaveBeenCalledTimes(1);

    act(() => {
      result.current.switchTrack(track1);
    });
    expect(instances[0].play).toHaveBeenCalledTimes(1);
    // deckB was primed once during unlockAndPlay; switching to same track must not call play again
    expect(instances[1].play).toHaveBeenCalledTimes(1);

    act(() => {
      result.current.switchTrack(track2);
    });
    expect(instances[1].play).toHaveBeenCalledTimes(2);
    expect(result.current.activeTrack?.id).toBe(track2.id);
  });

  it('mutes and unmutes both decks cleanly', () => {
    const track1 = WRAPPED_DATA.tracks[0];
    const { result } = renderHook(() => useAudioEngine(track1));

    act(() => {
      result.current.unlockAndPlay(track1);
    });
    act(() => {
      result.current.toggleMute();
    });
    expect(result.current.isMuted).toBe(true);
    expect(instances[0].muted).toBe(true);
    expect(instances[1].muted).toBe(true);

    act(() => {
      result.current.toggleMute();
    });
    expect(result.current.isMuted).toBe(false);
    expect(instances[0].muted).toBe(false);
  });

  it('primes deckB synchronously inside unlockAndPlay for iOS Safari', async () => {
    const track1 = WRAPPED_DATA.tracks[0];
    const { result } = renderHook(() => useAudioEngine(track1));

    await act(async () => {
      result.current.unlockAndPlay(track1);
      await Promise.resolve();
    });

    expect(instances[0].play).toHaveBeenCalledTimes(1);
    expect(instances[1].play).toHaveBeenCalledTimes(1);
    expect(instances[1].pause).toHaveBeenCalled();
  });

  it('detects silent read-only volume on iOS and switches cleanly without 600ms dual-track overlap', () => {
    volumeSilentNoop = true;
    const [track1, track2] = WRAPPED_DATA.tracks;
    const { result } = renderHook(() => useAudioEngine(track1));

    act(() => {
      result.current.unlockAndPlay(track1);
    });

    act(() => {
      result.current.switchTrack(track2);
    });

    // Outgoing must not keep playing alongside incoming at full volume
    const playingCount = instances.filter((d) => !d.paused).length;
    expect(playingCount).toBe(1);
    expect(result.current.activeTrack?.id).toBe(track2.id);
  });

  it('pauses on document hidden and resumes when visible if unmuted', async () => {
    const track1 = WRAPPED_DATA.tracks[0];
    const { result } = renderHook(() => useAudioEngine(track1));

    act(() => {
      result.current.unlockAndPlay(track1);
    });

    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    act(() => {
      document.dispatchEvent(new Event('visibilitychange'));
    });
    expect(instances[0].pause).toHaveBeenCalled();

    Object.defineProperty(document, 'hidden', { configurable: true, value: false });
    await act(async () => {
      document.dispatchEvent(new Event('visibilitychange'));
      await Promise.resolve();
    });
    expect(instances[0].play).toHaveBeenCalledTimes(2);
  });

  it('handles rejected play promises gracefully without uncaught errors', async () => {
    rejectPlay = true;
    const track1 = WRAPPED_DATA.tracks[0];
    const { result } = renderHook(() => useAudioEngine(track1));

    await act(async () => {
      result.current.unlockAndPlay(track1);
      await Promise.resolve();
    });

    expect(result.current.activeTrack?.id).toBe(track1.id);
  });
});
