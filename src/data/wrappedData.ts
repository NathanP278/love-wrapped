export interface TrackItem {
  id: string;
  rank: number;
  title: string;
  artist: string;
  previewUrl: string;
  localSrc: string;
  artworkUrl: string;
  spotifyUrl: string;
}

export interface FoodSpot {
  rank: number;
  name: string;
  photo: string;
  badge?: string;
}

export interface PeakMonth {
  id: string;
  monthLabel: string;
  monthIndex: number;
  title: string;
  photo: string;
  bgColor: string;
  accentColor: string;
  inkColor: string;
}

export interface RelationshipEra {
  id: string;
  title: string;
  subtitle: string;
  gradient: [string, string, string];
}

export interface BreakdownItem {
  id: string;
  label: string;
  percent: number;
  color: string;
  cheekyNote?: string;
}

export const WRAPPED_DATA = {
  partnerName: 'Maya',
  senderName: 'Leo',
  startIso: '2025-12-04T19:30:00Z',
  startDisplay: 'Dec 4, 2025 at 7:30 PM',
  monthsaryNumber: 12,
  milestoneUnit: 'months',
  editionLabel: '1st Anniversary Edition',
  monthsaryDateLabel: 'December 4, 2026',
  nextChapterLabel: 'Year 2 loading...',
  timeReceiptTagline: 'Top 0.01% of coffee-fueled duos worldwide.',
  cardFooterLabel: 'MAYA & LEO · 12 MONTHS',
  shareTitle: 'Love Wrapped: Maya & Leo',
  exportFilenamePrefix: 'love-wrapped',
  closingHeading: 'Happy 1st Anniversary, Maya',
  biggestDay: {
    dateLabel: 'August 16, 2026',
    headline: 'Our first summer music festival!',
    subcopy: 'Front row lights, sore feet, zero voice left.',
    photos: ['/photos/1.jpg', '/photos/2.jpg'] as const,
  },
  foodSubtitle: "Leo's Picks (subject to debate)",
  foodFooterPill: 'Still undefeated when we say "idk, you pick"',
  foodSpots: [
    {
      rank: 1,
      name: 'Midnight Ramen',
      photo: '/photos/3.jpg',
      badge: 'Top 0.1% Regular',
    },
    {
      rank: 2,
      name: 'Omakase Sushi',
      photo: '/photos/4.jpg',
    },
    {
      rank: 3,
      name: 'Corner Street Tacos',
      photo: '/photos/5.jpg',
    },
    {
      rank: 4,
      name: 'Sunday Pancakes',
      photo: '/photos/6.jpg',
    },
    {
      rank: 5,
      name: 'Iced Matcha Bar',
      photo: '/photos/7.jpg',
    },
  ] satisfies FoodSpot[],
  peakMonths: [
    {
      id: 'jan-2026',
      monthLabel: 'Jan 2026',
      monthIndex: 0,
      title: 'Cozy Cabin Weekend',
      photo: '/photos/10.jpg',
      bgColor: '#19D3A2',
      accentColor: '#FF2E88',
      inkColor: '#0D0D0F',
    },
    {
      id: 'may-2026',
      monthLabel: 'May 2026',
      monthIndex: 4,
      title: 'Coastline Road Trip',
      photo: '/photos/9.jpg',
      bgColor: '#E8B817',
      accentColor: '#FF4D2E',
      inkColor: '#0D0D0F',
    },
    {
      id: 'oct-2026',
      monthLabel: 'Oct 2026',
      monthIndex: 9,
      title: 'Golden Autumn Walks',
      photo: '/photos/8.jpg',
      bgColor: '#3E1278',
      accentColor: '#A6E22E',
      inkColor: '#F2F1EC',
    },
  ] satisfies PeakMonth[],
  tracks: [
    {
      id: 'track-1',
      rank: 1,
      title: 'Electric Love',
      artist: 'BØRNS',
      previewUrl:
        'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/19/8e/bd/198ebd2a-f7b5-b82c-9db2-cadbfe2f9240/mzaf_9391082379687958798.plus.aac.p.m4a',
      localSrc: '/audio/1.mp3',
      artworkUrl:
        'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/07/37/8e/07378ef3-7950-ba76-4280-9acb0e5d032a/15UMGIM42534.rgb.jpg/600x600bb.jpg',
      spotifyUrl: 'https://open.spotify.com/track/2GiJYvgVaD2HtM8GqD9EgQ',
    },
    {
      id: 'track-2',
      rank: 2,
      title: 'golden hour',
      artist: 'JVKE',
      previewUrl:
        'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/30/02/8c/30028c8a-a125-5466-bcc6-27a83b1c0135/mzaf_16911571635366913039.plus.aac.p.m4a',
      localSrc: '/audio/2.mp3',
      artworkUrl:
        'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/8d/1a/7b/8d1a7b44-316f-7c7f-4380-935673fb697a/5056167175650.jpg/600x600bb.jpg',
      spotifyUrl: 'https://open.spotify.com/track/5odlY52u43F5WrByh2pS7s',
    },
    {
      id: 'track-3',
      rank: 3,
      title: 'Best Part (feat. Daniel Caesar)',
      artist: 'H.E.R.',
      previewUrl:
        'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/57/5a/30/575a30e2-83b2-0810-104d-681343521476/mzaf_10862779365075492896.plus.aac.p.m4a',
      localSrc: '/audio/3.mp3',
      artworkUrl:
        'https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/27/40/34/274034b3-42d9-ba59-b22c-dc4f57672ee0/886446799513.jpg/600x600bb.jpg',
      spotifyUrl: 'https://open.spotify.com/track/1RMJOxR6GRPsBHL8qeC2ux',
    },
    {
      id: 'track-4',
      rank: 4,
      title: 'Lovers Rock',
      artist: 'TV Girl',
      previewUrl:
        'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/42/a1/c3/42a1c316-f002-3b36-7b5f-855fc3bcce7d/mzaf_14970673755229581510.plus.aac.p.m4a',
      localSrc: '/audio/4.mp3',
      artworkUrl:
        'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/3d/09/0c/3d090c87-f02b-3c3c-cedf-603cc900082f/888174780955_cover.jpg/600x600bb.jpg',
      spotifyUrl: 'https://open.spotify.com/track/6dBUzqJTbnIa1TwYbyw5CM',
    },
    {
      id: 'track-5',
      rank: 5,
      title: 'Coffee',
      artist: 'beabadoobee',
      previewUrl:
        'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/ad/a8/35/ada83596-5e76-e480-def6-b882ca10bfcb/mzaf_9038352204269951733.plus.aac.p.m4a',
      localSrc: '/audio/5.mp3',
      artworkUrl:
        'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/9a/9e/05/9a9e0570-bee1-20b5-e512-38b5e1168a76/192641174858_Cover.jpg/600x600bb.jpg',
      spotifyUrl: 'https://open.spotify.com/track/429NtPmr12aypzFH3FkN9l',
    },
  ] satisfies TrackItem[],
  eras: [
    {
      id: 'sourdough',
      title: 'The 2-Week Sourdough Phase',
      subtitle: 'Bought a fancy scale, named the starter, went right back to bakery bread.',
      gradient: ['#A6E22E', '#19D3A2', '#9D9BFF'],
    },
    {
      id: 'roadtrips',
      title: 'The Spontaneous Roadtrip Era',
      subtitle: 'Zero itinerary, five playlists, and somehow the best unplanned detours.',
      gradient: ['#FF4D2E', '#FF2E88', '#F5E628'],
    },
    {
      id: 'sleepy',
      title: 'Night Owls to 10PM Sleepers',
      subtitle: 'From 2AM diner runs to fighting sleep halfway through one episode.',
      gradient: ['#9D9BFF', '#FF2E88', '#19D3A2'],
    },
  ] satisfies RelationshipEra[],
  breakdownHeading: 'How we actually spent our 525,600+ minutes',
  breakdown: [
    {
      id: 'reels',
      label: 'Sending reels across the room',
      percent: 32,
      color: '#A6E22E',
    },
    {
      id: 'food',
      label: 'Debating where to eat',
      percent: 22,
      color: '#FF4D2E',
    },
    {
      id: 'karaoke',
      label: 'Car karaoke sessions',
      percent: 18,
      color: '#9D9BFF',
    },
    {
      id: 'games',
      label: 'Co-op couch gaming',
      percent: 15,
      color: '#F5E628',
    },
    {
      id: 'coffee',
      label: 'Iced coffee detours',
      percent: 11,
      color: '#19D3A2',
    },
    {
      id: 'hoodies',
      label: 'Stealing hoodies',
      percent: 2,
      color: '#F2F1EC',
      cheekyNote: 'No regrets.',
    },
  ] satisfies BreakdownItem[],
  coupleClub: {
    name: 'THE GOLDEN HOUR CO-PILOTS',
    shortName: 'Golden Hour Duo',
    traits: [
      'Foodies',
      'Playlist Curators',
      'Best Friends',
      'Roadtrip Ready',
      'Always 10 Min Late',
    ],
    ageKicker: '12 months on paper. Old married couple energy by month 3.',
  },
  favoritePhotos: [
    '/photos/11.jpg',
    '/photos/12.jpg',
    '/photos/13.jpg',
    '/photos/14.jpg',
    '/photos/15.jpg',
    '/photos/16.jpg',
    '/photos/17.jpg',
    '/photos/18.jpg',
  ] as const,
  heroPhoto: {
    photo: '/photos/19.jpg',
    caption: 'To year two!',
  },
  closingMessage:
    "Happy 1st anniversary, Maya! Twelve months went by way too fast, and somehow every week with you still feels like my favorite part of the calendar. Thank you for turning ordinary coffee runs, late-night drives, and random rainy Sundays into memories I never want to forget. Here is to more good food, louder car karaoke, and everything waiting for us in year two!",
} as const;
