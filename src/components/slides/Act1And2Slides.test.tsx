import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { WRAPPED_DATA } from '../../data/wrappedData';
import { Slide01Launch } from './Slide01Launch';
import { Slide02TimeReceipt } from './Slide02TimeReceipt';
import { Slide03BiggestDay } from './Slide03BiggestDay';
import { Slide04FoodSpots } from './Slide04FoodSpots';
import { Slide05PeakMonths } from './Slide05PeakMonths';

describe('Act 1 and Act 2 Slides (Slides 1 to 5)', () => {
  it('Slide01Launch renders greeting and calls onStart when CTA is tapped', () => {
    const onStart = vi.fn();
    render(<Slide01Launch onStart={onStart} />);
    expect(screen.getByText('Hi Maya.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Tap to Unwrap 12/i }));
    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it('Slide02TimeReceipt renders live minutes, days, hours, 12 months, and tagline', () => {
    render(<Slide02TimeReceipt />);
    expect(screen.getByText(/minutes together/i)).toBeInTheDocument();
    expect(screen.getByText('12')).toBeInTheDocument();
    expect(screen.getByText(/^months$/i)).toBeInTheDocument();
    expect(screen.getByText(WRAPPED_DATA.timeReceiptTagline)).toBeInTheDocument();
  });

  it('Slide03BiggestDay renders biggest day photos and swaps front card on tap', () => {
    render(<Slide03BiggestDay />);
    expect(screen.getByText(/August 16, 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/Our first summer music festival!/i)).toBeInTheDocument();

    const deckBtn = screen.getByRole('button', { name: /Swap highlight photo/i });
    const img1 = screen.getByAltText(/Biggest day highlight 1/i);
    const img2 = screen.getByAltText(/Biggest day highlight 2/i);

    expect(img1.closest('[data-front]')).toHaveAttribute('data-front', 'true');
    expect(img2.closest('[data-front]')).toHaveAttribute('data-front', 'false');

    fireEvent.click(deckBtn);

    expect(img1.closest('[data-front]')).toHaveAttribute('data-front', 'false');
    expect(img2.closest('[data-front]')).toHaveAttribute('data-front', 'true');
  });

  it('Slide04FoodSpots renders subtitle, all 5 food spots, and Top 0.1% badge', () => {
    render(<Slide04FoodSpots />);
    expect(screen.getByText(WRAPPED_DATA.foodSubtitle)).toBeInTheDocument();
    for (const spot of WRAPPED_DATA.foodSpots) {
      expect(screen.getByText(spot.name)).toBeInTheDocument();
    }
    expect(screen.getByText('Top 0.1% Regular')).toBeInTheDocument();
  });

  it('Slide05PeakMonths renders radial 12-month wheel and switches moments on pill tap', () => {
    render(<Slide05PeakMonths />);
    expect(screen.getByText('JAN')).toBeInTheDocument();
    expect(screen.getByText('DEC')).toBeInTheDocument();
    expect(screen.getByText('Cozy Cabin Weekend')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Oct 2026' }));

    expect(screen.getByText('Golden Autumn Walks')).toBeInTheDocument();
    const img = screen.getByAltText(/Golden Autumn Walks/i);
    expect(img).toHaveAttribute('src', '/photos/8.jpg');
  });
});
