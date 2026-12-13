# Local Hotel Images (`client/public/images`)

The site uses `<Photo>` with `<picture>` for local `.webp` files in this folder and switches automatically to an inline SVG illustration (`<ArtFallback>`) whenever an image file is not present.

## Expected files

| File | Aspect ratio | Suggested pixels | Max size | Subject |
|---|---|---|---|---|
| `hero.webp` | `16:9` | `1920 x 1080` | `300 KB` | Sri Lankan coastline at golden hour, ocean horizon and palms |
| `about.webp` | `4:3` | `1200 x 900` | `300 KB` | Calm hotel verandah, courtyard garden, or coastal lounge |
| `room-1.webp` | `4:3` | `1200 x 900` | `300 KB` | Lagoon Garden Room — ground-floor garden room |
| `room-2.webp` | `4:3` | `1200 x 900` | `300 KB` | Verandah Twin — twin beds with shaded verandah |
| `room-3.webp` | `4:3` | `1200 x 900` | `300 KB` | Cinnamon Deluxe — warm timber bedroom with king bed |
| `room-4.webp` | `4:3` | `1200 x 900` | `300 KB` | Monsoon Loft — top-floor room with window seat |
| `room-5.webp` | `4:3` | `1200 x 900` | `300 KB` | Tea Estate Family Room — spacious connected family room |
| `room-6.webp` | `4:3` | `1200 x 900` | `300 KB` | Sapphire Ocean Suite — corner ocean-view suite |
| `exp-tea.webp` | `3:2` | `1200 x 800` | `300 KB` | Mist over Sri Lankan tea hills |
| `exp-food.webp` | `3:2` | `1200 x 800` | `300 KB` | Fresh Sri Lankan breakfast table |
| `exp-coast.webp` | `3:2` | `1200 x 800` | `300 KB` | Calm sandy beach and shallow bay |
| `cta.webp` *(optional)* | `16:9` | `1600 x 900` | `300 KB` | Evening lantern light along the garden or beach |

Optional responsive variants (`{name}-800.webp`) are also supported automatically in `<Photo>` if provided.

## Photos included

The AI-generated photos for this prototype are now in this folder as `.webp` (plus an
`-800.webp` variant for smaller screens). They were converted from the supplied JPEG files
kept in the repository folder `images/`; see `CREDITS.md` for the mapping, pixel sizes and
file sizes. To replace a photo, save the new one with the same name and run `npm run build`
again. A missing file is never a broken image: `<Photo>` falls back to the inline SVG art.

## Licence reminder

Only add photos you took yourself or downloaded with a verified permissive licence (for example Unsplash Licence or CC0 / CC BY with attribution), and record every photo in [`CREDITS.md`](./CREDITS.md). For AI-generated images, record the tool, the date and the prompt file instead.
