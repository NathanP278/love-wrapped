import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { WRAPPED_DATA } from './wrappedData';

describe('WRAPPED_DATA integrity', () => {
  it('sums relationship breakdown percentages to exactly 100', () => {
    const total = WRAPPED_DATA.breakdown.reduce((sum, item) => sum + item.percent, 0);
    expect(total).toBe(100);
  });

  it('references all 19 photos that exist in public/photos', () => {
    const allPaths = [
      ...WRAPPED_DATA.biggestDay.photos,
      ...WRAPPED_DATA.foodSpots.map((f) => f.photo),
      ...WRAPPED_DATA.peakMonths.map((m) => m.photo),
      ...WRAPPED_DATA.favoritePhotos,
      WRAPPED_DATA.heroPhoto.photo,
    ];
    expect(allPaths).toHaveLength(19);
    for (const rel of allPaths) {
      const fullPath = path.resolve(process.cwd(), 'public', rel.replace(/^\//, ''));
      expect(fs.existsSync(fullPath), `Missing ${rel}`).toBe(true);
    }
  });

  it('has 5 tracks with valid preview and artwork URLs', () => {
    expect(WRAPPED_DATA.tracks).toHaveLength(5);
    for (const track of WRAPPED_DATA.tracks) {
      expect(track.previewUrl).toMatch(/^https:\/\/audio-ssl\.itunes\.apple\.com\//);
      expect(track.artworkUrl).toMatch(/^https:\/\/is1-ssl\.mzstatic\.com\//);
      expect(track.localSrc).toMatch(/^\/audio\/\d+\.mp3$/);
    }
  });

  it('contains zero em dashes or en dashes anywhere in copy', () => {
    const serialized = JSON.stringify(WRAPPED_DATA);
    expect(serialized).not.toMatch(/[\u2014\u2013]/);
  });

  it('has a non-empty closing message', () => {
    expect(WRAPPED_DATA.closingMessage.length).toBeGreaterThan(40);
  });
});
