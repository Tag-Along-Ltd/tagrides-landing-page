# Pitch media provenance

## Lagos shared-transport photograph

- Local file: `public/assets/pitch/context/lagos-local-bus.jpg`
- Source: [Local Bus for transport in Lagos — Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Local_Bus_for_transport_in_Lagos.jpg)
- Creator credited on source page: Jonywikis
- Licence: **CC0 1.0**. Attribution is not required; the pitch still links the source and licence context for transparency.
- Use: documentary context for existing shared transport in Lagos. It is not a TagRides vehicle, endorsement or rider testimonial. The photograph contains no identifiable passengers.

The separate `Bus-terminal_in_Oshodi.jpg` candidate was a schematic map, not a photograph, and is not shipped.

## Research charts

- `public/assets/pitch/research/rider-priorities.png`: original chart rendered from `src/data/lagos-rider-survey.json`.
- `public/assets/pitch/research/route-comparison.png`: original chart rendered from the first five historical routes in `src/data/pitch.json`.
- Regenerate with `node scripts/render-pitch-research.mjs`. Set `CHROME_PATH` if Playwright's bundled browser is not installed.
- These are presentation graphics, not independent research evidence. The source data, dates and sampling limitations are visible on the images and in the surrounding pitch copy.

## Presentation offline cache

`public/pitch-sw.js` pre-caches the three pitch audiences, all print views, public research links, product images, charts and other same-origin presentation assets. Runtime-loaded Next.js chunks and fonts are cached as they are used. Evidence previews use unoptimized local PNGs so opening a modal never requires a new server-side image transformation. External citations require connectivity and are labelled accordingly when offline.
