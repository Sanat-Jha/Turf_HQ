# TurfHQ — Box Cricket & Pickleball

Scroll-driven landing pages for TurfHQ 2.0, Ek Murti Chowk, Greater Noida West.
Live at **https://sanat-jha.github.io/Turf_HQ/**

| Route | What it is |
| ----- | ---------- |
| `/` | Chooser — Box Cricket or Pickleball |
| `/cricket` | Box cricket, driven by four hand-animated frame sequences |
| `/pickleball` | Pickleball, driven by three stills with scroll-linked drift |

Both sports share one animation system: sequences and stills are pinned while
solid-colour sections wipe in and out over them.

## How the animation works

`src/components/FrameSequence.tsx` pins a `<canvas>` for a fixed scroll runway and maps
scroll position to a frame index:

- Scroll progress is lerped each frame, so playback stays smooth instead of snapping.
- If a frame has not decoded yet, the nearest decoded frame is drawn — the canvas never
  flashes empty mid-load.
- Sequences arm their preload 1.5 viewports ahead via `IntersectionObserver`.
- The hero additionally attract-plays once on load, then hands control back to scroll on
  the first wheel / touch / key input.
- Overlay copy ("cues") is pinned to slices of scroll progress and cross-fades in place.

Sequences are declared in `src/lib/sequences.ts` — add frames to `public/frames/<id>/`
as zero-padded `001.webp` and register the count there.

`ImageStage` is the still-image counterpart used by the pickleball page: identical
pinning geometry and cue system, but it drifts one photograph (scroll-linked zoom and
pan) instead of swapping frames.

Raw source imagery lives in `source-assets/` and is gitignored. It is deliberately
outside `public/` — a `public/PickleBall/` folder collides with the `/pickleball`
route on case-insensitive filesystems.

## Frames

The 1280x720 source JPGs (~89MB) are **not** in git. The site ships an optimized WebP
set in `public/frames/` (147 frames, ~8.9MB) generated with:

```sh
ffmpeg -i "Ball Throw/frame_001.jpg" -c:v libwebp -quality 78 -compression_level 6 \
  public/frames/throw/001.webp
```

| Sequence | Frames | Section          |
| -------- | -----: | ---------------- |
| `throw`  |     37 | Hero — the delivery |
| `hit`    |     44 | The shot         |
| `miss`   |     43 | The drop         |
| `six`    |     23 | The six          |

## Develop

```sh
npm install
npm run dev
```

## Deploy to GitHub Pages

Pages serves this repo from `/Turf_HQ/`, so the build needs a matching `basePath`
(`next.config.ts` reads `NEXT_PUBLIC_BASE_PATH`). Pages is configured to deploy from the
`gh-pages` branch, root.

```sh
npm run build:pages          # static export into out/, basePath=/Turf_HQ

cd out
git init && git checkout -b gh-pages
git add -A && git commit -m "Deploy"
git push --force https://github.com/Sanat-Jha/Turf_HQ.git gh-pages:gh-pages
```

`public/.nojekyll` ships in the export so GitHub does not strip the `_next` directory.

## Content provenance

**Verified** (from public listings — magicpin, FITPASS, Google):
address `Plot 33, Ek Murti Chowk, near Cherry County, Greater Noida West, Sector 4,
UP 201308`, phone `+91 99102 80275`, `133+` online ratings, and the amenity list
(cafeteria, parking, water cooler, WiFi, bowling machine).

**Not verified — confirm before publishing as fact:**

- All pricing on both pages. No rates are published anywhere public; the tiers are
  plausible placeholders, not quotes.
- Opening hours are stated as 6:00 AM - 11:30 PM. FITPASS lists `00:00-23:30`, which
  is almost certainly a data-entry artefact rather than real hours.
- The cricket page's 4.9 / 500+ / 1,000+ / 95% stats and both review quotes are
  carried-over marketing copy.
- "FIFA-approved artificial grass" is an odd claim for a cricket turf — check it.
