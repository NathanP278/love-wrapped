import { WRAPPED_DATA, type TrackItem } from '../data/wrappedData';
import { SLIDE_CONFIGS } from './storyState';

export function getTrackForSlide(
  slideIndex: number,
  overrideTrackId?: string | null
): TrackItem {
  if (slideIndex === 11 && overrideTrackId) {
    const override = WRAPPED_DATA.tracks.find((t) => t.id === overrideTrackId);
    if (override) return override;
  }

  const clamped = Math.max(0, Math.min(SLIDE_CONFIGS.length - 1, slideIndex));
  const slideTrackId = SLIDE_CONFIGS[clamped].trackId;
  return (
    WRAPPED_DATA.tracks.find((t) => t.id === slideTrackId) ?? WRAPPED_DATA.tracks[0]
  );
}
