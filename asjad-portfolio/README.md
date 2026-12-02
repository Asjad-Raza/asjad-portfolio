# Asjad Raza — portfolio

Static site: Astro 5 + GSAP (ScrollTrigger) + Lenis. No framework runtime; every page is plain HTML.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # → dist/
npm run preview
npm run og         # re-render public/og.png (link-preview image)
```

## Editing content
All copy lives in `src/data/site.ts`. Layout code never needs to change for a wording edit.

- **CV:** drop the PDF at `public/Asjad-Raza-CV.pdf` and rebuild. The "Download CV" buttons appear only when that file exists.
- **Site address:** when the final URL is known, change `site` in `astro.config.mjs` and the sitemap line in `public/robots.txt`.

## Deploy (Cloudflare Pages)
```bash
npx wrangler login          # once
npm run deploy              # builds, then uploads dist/ to the "asjad-raza" Pages project
```
The first deploy creates the project and the address `https://asjad-raza.pages.dev`. If that name is taken, change
`--project-name` in `package.json` and `site` in `astro.config.mjs` to match.
Turn on **Web Analytics** for the project in the Cloudflare dashboard. It's cookie-free, so the site needs no consent banner.

## Design: "instrument panel"
Near-black, warm-white ink, ONE signal colour (acid lime `#c8f542`) for anything live/verified/actionable,
warning orange only for "flagged". Type: Archivo expanded (display), Instrument Sans (body), JetBrains Mono (labels).
Tokens in `src/styles/global.css`. Dark only, on purpose.

## Motion (`src/scripts/app.ts` + `src/scripts/fx/`)
- Boot sequence (first home visit per session, ~1.3 s), lime page-wipe between pages.
- HUD: Hyderabad/Auckland clocks, scroll %, current section (`data-section`), crosshair on desktop, film grain.
- Hero: ASCII character field that ripples under the pointer (`fx/ascii.ts`), name decodes from scrambled glyphs (`fx/decode.ts`).
- Scroll-driven scenes (`fx/scenes.ts`), pinned on desktop AND phones: receipt check, agent pipeline (path built from
  where the boxes land, so it works at any width), Mihwar horizontal gallery.
- Data tapes follow scroll speed/direction; outline-to-filled capability names; word-by-word README; changelog playhead;
  terminal that prints the skills; tilting credential plates; magnetic keys.
- Opt-in attributes: `data-reveal`, `data-stagger`, `data-decode`, `data-count`, `data-magnetic`, `data-tilt`.
- Markup is always the FINISHED state. Reduced-motion visitors get it as-is; if the script fails, a head timer
  removes the `motion` class after 2.5 s so nothing stays hidden.
