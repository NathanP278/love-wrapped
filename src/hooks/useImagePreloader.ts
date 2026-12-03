import { useEffect, useRef } from 'react';
import { WRAPPED_DATA } from '../data/wrappedData';

const SLIDE_IMAGES: Record<number, readonly string[]> = {
  2: WRAPPED_DATA.biggestDay.photos,
  3: WRAPPED_DATA.foodSpots.map((f) => f.photo),
  4: WRAPPED_DATA.peakMonths.map((m) => m.photo),
  10: [WRAPPED_DATA.tracks[0].artworkUrl],
  11: WRAPPED_DATA.tracks.map((t) => t.artworkUrl),
  12: WRAPPED_DATA.favoritePhotos,
  14: [WRAPPED_DATA.heroPhoto.photo],
};

export function useImagePreloader(slideIndex: number): void {
  const preloadedRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    const targets = [slideIndex, slideIndex + 1, slideIndex + 2];
    for (const idx of targets) {
      const urls = SLIDE_IMAGES[idx];
      if (!urls) continue;
      for (const url of urls) {
        if (preloadedRef.current.has(url)) continue;
        preloadedRef.current.add(url);
        const img = new Image();
        img.decoding = 'async';
        img.src = url;
      }
    }
  }, [slideIndex]);
}
