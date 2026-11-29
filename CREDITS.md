# Credits

## Video & image assets (royalty-free)

Both clips come from [Pexels](https://www.pexels.com) and are used under the [Pexels License](https://www.pexels.com/license/),
which allows free use on websites without attribution and permits modification. Credit is given here anyway.
The footage is **illustrative stock** and is not footage of Darboe's Bar & Restaurant or of The Gambia; the site says so next to the live-music clip.

| File(s) in `public/media/` | Used for | Source | Author |
| --- | --- | --- | --- |
| `hero-sunset.mp4`, `hero-sunset.webm`, `hero-sunset-poster.jpg` | Cinematic hero background (sunset beach with palms) | [Palm Trees Silhouettes on Beach at Sunset](https://www.pexels.com/video/palm-trees-silhouettes-on-beach-at-sunset-13882841/) (Pexels video 13882841) | Lula Studio |
| `live-band.mp4`, `live-band.webm`, `live-band-poster.jpg` | Live music section (band playing outdoors at dusk) | [Evening Outdoor Band Performance Captured at Dusk](https://www.pexels.com/video/evening-outdoor-band-performance-captured-at-dusk-29420612/) (Pexels video 29420612) | Tommaso Zucol |

### Edits made to the originals
- **hero-sunset**: scaled to 1280×720, 30 fps, audio removed, played forward then reversed (24 s seamless loop), re-encoded to H.264 (≈1.4 MB) and VP9 (≈1.9 MB). Poster is a frame from the original.
- **live-band**: cropped from the 4K original to the area around the band, scaled to 1280×720, 25 fps, audio removed (the original has no audio track), re-encoded to H.264 (≈1.3 MB) and VP9 (≈1.5 MB). Poster is a frame from the original.

## Other
- Dish photos are representative stock photos from [Unsplash](https://unsplash.com) (see `src/data/restaurantData.ts`), loaded by URL and not stored in this repository.
- Icons: [lucide-react](https://lucide.dev). Fonts: Inter and Playfair Display via `next/font/google`.
