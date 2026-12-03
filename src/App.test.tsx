import fs from 'node:fs';
import path from 'node:path';
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('./lib/exportCard', () => ({
  exportCardAsPng: vi.fn().mockResolvedValue('downloaded'),
  fetchImageAsDataUrl: vi.fn().mockResolvedValue(null),
}));

import { WRAPPED_DATA } from './data/wrappedData';
import { exportCardAsPng } from './lib/exportCard';
import App from './App';

describe('Love Wrapped App end-to-end flow', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal(
      'Audio',
      class {
        src = '';
        loop = false;
        muted = false;
        preload = '';
        currentTime = 0;
        paused = true;
        volume = 1;
        onerror = null;
        play = vi.fn().mockResolvedValue(undefined);
        pause = vi.fn();
      }
    );
  });

  it('walks from Slide 1 Launch through Slide 13 photo stack, Slide 14 closing note, Slide 15 themed summary cards, Save Card, and Replay', async () => {
    render(<App />);

    // Slide 1 Launch
    expect(screen.getByText('Hi Maya.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Tap to Unwrap 12/i }));

    // Slide 2 Live Time Receipt
    expect(screen.getByText(/minutes together/i)).toBeInTheDocument();

    // Advance via keyboard right arrow from Slide 2 (index 1) to Slide 13 (index 12) = 11 presses
    for (let i = 0; i < 11; i++) {
      fireEvent.keyDown(window, { key: 'ArrowRight' });
    }

    // Slide 13 Favorite Photos Stack (8 photos, zero captions)
    expect(screen.getByText('1 / 8')).toBeInTheDocument();
    const firstPhoto = screen.getByAltText(/Favorite memory 1 of 8/i);
    expect(firstPhoto).toHaveAttribute('src', '/photos/11.jpg');

    fireEvent.click(screen.getByRole('button', { name: /Next photo/i }));
    expect(screen.getByText('2 / 8')).toBeInTheDocument();

    // Advance to Slide 14 Closing Note
    fireEvent.click(screen.getByRole('button', { name: /^Next$/i }));
    expect(screen.getByText(WRAPPED_DATA.closingHeading)).toBeInTheDocument();
    expect(screen.getByText(WRAPPED_DATA.closingMessage)).toBeInTheDocument();

    // Advance to Slide 15 Collectible Summary Cards
    fireEvent.click(screen.getByRole('button', { name: /See Our 12 Card/i }));
    expect(screen.getByText(WRAPPED_DATA.heroPhoto.caption)).toBeInTheDocument();
    expect(screen.getByText(WRAPPED_DATA.cardFooterLabel)).toBeInTheDocument();

    // Switch through theme dots and verify aria-pressed + nowrap badges
    const limeDot = screen.getByRole('button', { name: /Lime Dots theme/i });
    expect(limeDot).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(limeDot);
    expect(limeDot).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByTestId('summary-card')).toHaveAttribute('data-theme', 'lime-dots');
    expect(screen.getByText(WRAPPED_DATA.heroPhoto.caption).className).toContain(
      'whitespace-nowrap'
    );
    expect(screen.getByText(WRAPPED_DATA.cardFooterLabel).className).toContain(
      'whitespace-nowrap'
    );

    // Verify Google Fonts stylesheet declares crossorigin="anonymous" for PNG export
    const html = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8');
    expect(html).toMatch(/fonts\.googleapis\.com\/css2[^>]*crossorigin="anonymous"/);

    // Save Card PNG export
    fireEvent.click(screen.getByRole('button', { name: /Save Card/i }));
    expect(exportCardAsPng).toHaveBeenCalledTimes(1);

    // Replay resets cleanly to Slide 2
    fireEvent.click(screen.getByRole('button', { name: /Replay from Beginning/i }));
    expect(screen.getByText(/minutes together/i)).toBeInTheDocument();
  });
});
