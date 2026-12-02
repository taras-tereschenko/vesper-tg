# vesper.taras.page

The product page for Vesper for Telegram. Vite, TypeScript, SolidJS 2 and StyleX, built to static files and served by Cloudflare Workers static assets, like [taras.page](https://taras.page). Set in [Allo](https://allo.joshpuckett.me) by Josh Puckett (OFL). The page opens on the two accent colours set large beside two iPhones, with the install options under them, then shows the macOS window, the iOS chat list and the palette as three messages in a Telegram chat drawn in the theme. ui-sdk provides the chat's Clean/Pattern keys, the QR cards and the copy buttons, and exposes the page to browser agents over WebMCP. Icons come from [Hugeicons](https://hugeicons.com) (`@hugeicons/core-free-icons`, rendered by `src/Icon.tsx`, since `@hugeicons/solid-js` targets Solid 1).

## Run locally

```sh
npm install
npm run dev        # http://localhost:5173
npm test           # links, QR, Clean/Pattern keys, copy and agent tests (jsdom)
npm run font       # rebuilds the two Allo cuts in public/fonts/ (needs uv)
npm run build      # dist/, with the page prerendered into index.html
npm run preview    # serve dist/
```

`npm run dev` and `npm run build` first run `scripts/prepare.mjs`, which encodes `../showcase/shots/*.png` (the privacy-checked set, the only screenshots the page uses) to AVIF and WebP in `src/shots/` (generated, ignored).

`npm run build` ends with `scripts/prerender.mjs`, which renders the page on the server (Solid's `renderToString`, through `src/entry-server.tsx`) and writes it into `dist/index.html`, so the first paint is the page and not an empty document; `src/main.tsx` then hydrates it. Solid's hydration bootstrap is served as a file, since the CSP allows no inline scripts. Anything that depends on the device (iOS, touch) starts out as a computer on both sides and is updated after hydration.

## Edit

- Links: `src/content.ts`. The poster: `src/Poster.tsx`. The conversation, its palette lines and Vesper tokens: `src/Chat.tsx`.
- The poster's hex codes swell a little heavier and rounder near a mouse pointer through Allo's axes (`src/kinetic.ts`); Reduce Motion turns it off. On a computer, an iOS install option opens a QR card instead of the link.
- `global.css` keeps its base rules in `@layer base`, below StyleX's layers. Unlayered rules there would override every StyleX margin.
- Colours, fonts and easing: `src/tokens.stylex.ts`. The page's chrome uses the theme's own values.
- StyleX drops `border`, `borderTop` and other border shorthands without a warning, longhands beat shorthands like `padding`, and it tries to evaluate helpers called inside `stylex.attrs()`: keep those to plain `a && b` checks.
- Fonts: `scripts/allo.sh` cuts two files from the `allo-font` package: text with roundness pinned at 30 (159 kB), and the poster's seven hex glyphs with weight and roundness (11 kB). Every number uses ss03 (open 4, straight-tailed 6 and 9) and cv01 (footed 1); times add tabular figures.
- `public/og.png` is a screenshot of the poster at 1600×840 (1.5× pixel density), scaled to 1200×630.

## Deploy

```sh
npx wrangler login   # once
npm run deploy       # builds and deploys
```

`wrangler.jsonc` attaches the `vesper-tg` Worker to `vesper.taras.page` as a custom domain, so Cloudflare creates the DNS record in the `taras.page` zone on the first deploy. No Worker script runs: every request is a static-asset hit. `public/_headers` sets HSTS, the CSP and caching, and the same WebMCP origin-trial token as taras.page (issued for subdomains, expires 2027-03-30).
