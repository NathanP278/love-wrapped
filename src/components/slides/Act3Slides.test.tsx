import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { WRAPPED_DATA } from '../../data/wrappedData';
import { Slide06ErasIntro } from './Slide06ErasIntro';
import { Slide07Eras } from './Slide07Eras';
import { Slide08Breakdown } from './Slide08Breakdown';
import { Slide09CoupleClub } from './Slide09CoupleClub';
import { Slide10SoundtrackTease } from './Slide10SoundtrackTease';
import { Slide11TopSong } from './Slide11TopSong';
import { Slide12TopSongsList } from './Slide12TopSongsList';

describe('Act 3 Slides (Slides 6 to 12)', () => {
  it('Slide06ErasIntro renders transition copy', () => {
    render(<Slide06ErasIntro />);
    expect(screen.getByText(/Three totally different eras/i)).toBeInTheDocument();
  });

  it('Slide07Eras renders Era 1 and switches to Era 3 on tab click', () => {
    render(<Slide07Eras />);
    expect(screen.getByText('The 2-Week Sourdough Phase')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Era 3' }));
    expect(screen.getByText('Night Owls to 10PM Sleepers')).toBeInTheDocument();
  });

  it('Slide08Breakdown renders all 6 percentages and labels', () => {
    render(<Slide08Breakdown />);
    for (const item of WRAPPED_DATA.breakdown) {
      expect(screen.getByText(`${item.percent}%`)).toBeInTheDocument();
      expect(screen.getByText(item.label)).toBeInTheDocument();
    }
  });

  it('Slide09CoupleClub renders club title, all 5 trait chips, and relationship age kicker', () => {
    render(<Slide09CoupleClub />);
    expect(screen.getByText(WRAPPED_DATA.coupleClub.name)).toBeInTheDocument();
    for (const trait of WRAPPED_DATA.coupleClub.traits) {
      expect(screen.getByText(trait)).toBeInTheDocument();
    }
    expect(screen.getByText(WRAPPED_DATA.coupleClub.ageKicker)).toBeInTheDocument();
  });

  it('Slide10SoundtrackTease renders countdown tease', () => {
    render(<Slide10SoundtrackTease />);
    expect(screen.getByText(/Ready for our #1 song/i)).toBeInTheDocument();
  });

  it('Slide11TopSong renders top song and official album artwork', () => {
    render(<Slide11TopSong />);
    expect(screen.getByText('Electric Love')).toBeInTheDocument();
    expect(screen.getByText('BØRNS')).toBeInTheDocument();
    const img = screen.getByAltText(/Electric Love album cover/i);
    expect(img).toHaveAttribute('src', WRAPPED_DATA.tracks[0].artworkUrl);
  });

  it('Slide12TopSongsList renders all 5 songs and previews clicked track', () => {
    const onPreviewTrack = vi.fn();
    render(
      <Slide12TopSongsList
        activeTrackId={WRAPPED_DATA.tracks[0].id}
        onPreviewTrack={onPreviewTrack}
      />
    );

    for (const track of WRAPPED_DATA.tracks) {
      expect(screen.getByText(track.title)).toBeInTheDocument();
    }

    fireEvent.click(screen.getByRole('button', { name: /Play Coffee by beabadoobee/i }));
    expect(onPreviewTrack).toHaveBeenCalledWith(WRAPPED_DATA.tracks[4]);
  });
});
