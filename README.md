# TurfHQ — Box Cricket Landing Page

A single scroll-driven landing page for TurfHQ, Noida's premium box cricket turf.
Live at **https://sanat-jha.github.io/Turf_HQ/**

Four hand-animated frame sequences play as you scroll, cut together with solid-colour
sections that carry the copy.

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

## Placeholder content

Address (`Sector XX`), phone (`+91 XXXXX XXXXX`), the WhatsApp number in
`src/app/page.tsx`, and the review quote are placeholders carried over from the previous
site. The stats (4.9 / 500+ / 1,000+ / 95%) and the "FIFA-approved artificial grass"
claim are unverified marketing copy — confirm before treating any of it as fact.
