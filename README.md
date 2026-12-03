# Love Wrapped

A mobile-first, Spotify Wrapped style interactive anniversary and relationship recap web app built with **React**, **TypeScript**, **Framer Motion**, and **Tailwind CSS**.

Turn your favorite photos, shared songs, food spots, inside-joke eras, and milestone stats into a swipeable 15-slide story experience with smooth crossfading music and collectible PNG share cards.

> **Live Demo:** [https://love-wrapped-gray.vercel.app](https://love-wrapped-gray.vercel.app) *(featuring fictional demo couple Maya & Leo)*

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FNathanP278%2Flove-wrapped)

---

## Preview

| Launch Opener (2024 Neon) | Peak Month Radial Dial (2023) | Relationship Breakdown (2025 Op-Art) | Collectible Summary Card (2x PNG) |
| :---: | :---: | :---: | :---: |
| <img src="docs/screenshots/01-launch.png" alt="Launch Opener slide" width="195" /> | <img src="docs/screenshots/02-radial-dial.png" alt="Peak Month Radial Dial slide" width="195" /> | <img src="docs/screenshots/03-breakdown.png" alt="Relationship Breakdown dot-bar chart slide" width="195" /> | <img src="docs/screenshots/04-summary-card.png" alt="Collectible Summary Card slide" width="195" /> |

---

## Highlights

- **Best-of Hybrid Wrapped Aesthetic:** Combines 2024 dark neon 3D depth ribbons, 2023 vibrant solid palettes with a spinning 12-month radial dial, and 2025 high-contrast B&W Op-Art patterns, dot-bar charts, club emblems, and collectible vertical-number summary cards.
- **Native Story Feel on Mobile & Desktop:** Full-bleed `100dvh` mobile stage (centered 9:16 phone frame on desktop) with GPU-composited top progress bars, tap left/right navigation, swipe gestures, press-and-hold to pause, keyboard shortcuts (`ArrowLeft`, `ArrowRight`, `Space`, `M`), and `prefers-reduced-motion` support.
- **iOS-Safe Dual-Deck Audio Crossfade:** Smoothly crossfades across 5 chapter tracks using verified 30-second song previews (or optional local `/public/audio/1.mp3` to `5.mp3` files), synchronously unlocking dual audio decks on iOS Safari and detecting read-only volume cleanly.
- **2x PNG Share Card Export (iOS Safari Hardened):** Swipe across 4 collectible card themes on Slide 15 (Yellow Checker, Periwinkle Stripes, Coral Swirl, Lime Dots) and tap **Save Card** to share natively via the Web Share API or download a crisp 2x PNG with embedded fonts and pre-inlined hero imagery.
- **One-File Customization:** Every name, date, stat, food spot, era, song, caption, and closing note lives in a single typed file (`src/data/wrappedData.ts`).

---

## The 15-Slide Story Arc

| Slide | Section | Visual Style | Interactive Touch |
|---|---|---|---|
| 1 | **Launch Opener** | 2024 Dark Neon Depth | Tap CTA unlocks audio cleanly |
| 2 | **Live Time Receipt** | 2024 Neon + Bold Type | 850ms count-up + live ticking minutes, days, hours |
| 3 | **Your Biggest Day** | 2024 Diamond Pixel Frame | Tap stacked highlight photos to flip |
| 4 | **Top 5 Food Spots** | 2024 Electric Yellow List | Staggered ranked cards + Top 0.1% Regular badge |
| 5 | **Peak Month Moments** | 2023 Spinning Radial Dial | Auto-cycles + tappable month pills spin the wheel |
| 6 | **Eras Transition** | 2024 Dark Starfield | Pacing breather |
| 7 | **Relationship Eras** | 2024 Sweeping Ribbons | Auto-steps + tappable Era 1 to 3 tabs |
| 8 | **Relationship Breakdown** | 2025 Op-Art Dot-Bar Chart | 6 animated dot-matrix bars summing to 100% |
| 9 | **Couple Club & Age** | 2025 Op-Art Bullseye | Spinning geometric star emblem + trait chips |
| 10 | **Soundtrack Suspense** | 2024 Red & Green Tease | Animated 3-2-1 countdown |
| 11 | **Our #1 Song** | 2024 Album Spotlight | Peeking spinning vinyl + soundwave bars |
| 12 | **Top 5 Shared Songs** | 2024 Bold Red List | Tap any row to preview that exact track live |
| 13 | **Favorite Moments** | 2025 Op-Art Photo Stack | Draggable/tappable 8-photo card deck |
| 14 | **Closing Note** | Soft Dark Romantic | Frosted scrollable anniversary letter |
| 15 | **Collectible Summary Cards** | 2025 Vertical Number Cards | 4 swipeable themes + **Save Card** 2x PNG export |

---

## Make Your Own in 5 Minutes

### 1. Clone & Install

```bash
git clone https://github.com/NathanP278/love-wrapped.git
cd love-wrapped
npm install
```

### 2. Drop In Your 19 Photos

Replace the demo images inside `photos/` (`1.jpg` through `19.jpg`):

- `1.jpg`, `2.jpg`: Biggest day highlight photos (Slide 3)
- `3.jpg` to `7.jpg`: Top 5 food spots (Slide 4)
- `8.jpg`, `9.jpg`, `10.jpg`: Peak month moments (Slide 5)
- `11.jpg` to `18.jpg`: Favorite moments stack (Slide 13)
- `19.jpg`: Hero photo on the collectible summary card (Slide 15)

Then run the built-in `sharp` optimizer to generate fast, EXIF-rotated, mobile-ready copies in `public/photos/`:

```bash
npm run optimize-photos
```

### 3. Personalize `src/data/wrappedData.ts`

Open [`src/data/wrappedData.ts`](src/data/wrappedData.ts) and edit:
- Names, start timestamp (`startIso`), milestone number (`monthsaryNumber`), and edition label
- Top 5 food spots, peak months, 3 relationship eras, 6 breakdown habits (must total `100%`), couple club traits, and your closing note
- Your 5 shared songs (replace `previewUrl` / `artworkUrl`, or drop local `.mp3` files into `public/audio/1.mp3` through `5.mp3` to override previews automatically)

Also update the page `<title>` and OpenGraph tags in [`index.html`](index.html).

### 4. Preview, Test & Deploy

```bash
npm run dev      # Local mobile/desktop preview (tip: append ?slide=1..15 to jump straight to any slide)
npm test         # Run 42 unit & integration tests (Vitest)
npm run build    # Production static bundle in dist/
```

Push to GitHub and import into **Vercel** (or click the Deploy button above). `vercel.json` is pre-configured for Vite.

---

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 + custom SVG Op-Art and neon depth layers
- **Motion:** Framer Motion (`MotionConfig reducedMotion="user"`)
- **Icons:** Lucide React
- **Card Export:** `html-to-image` + Web Share API with iOS Safari pre-inlining & WebKit warm-up
- **Image Pipeline:** `sharp` (`scripts/optimize-photos.mjs`)
- **Testing:** Vitest + React Testing Library + jsdom

## Demo Credits

The live demo uses fictional couple data (**Maya & Leo**) and royalty-free Creative Commons photography sourced via [Openverse](https://openverse.org), plus official 30-second audio previews and album artwork from the Apple Music catalog.

## License

[MIT](LICENSE)
