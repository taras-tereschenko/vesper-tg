# vesper.taras.page

The product page for Vesper for Telegram. Vite, TypeScript, SolidJS 2 and StyleX, built to static files and served by Cloudflare Workers static assets, like [taras.page](https://taras.page). Set in [Allo](https://allo.joshpuckett.me) by Josh Puckett (OFL). ui-sdk provides the variant toggle, the colour strip, the QR hover cards and the copy button, and exposes the page to browser agents over WebMCP.

## Run locally

```sh
npm install
npm run dev        # http://localhost:5173
npm test           # links, QR, toggle, inspector, copy and agent tests (jsdom)
npm run font       # rebuilds public/fonts/allo-latin.woff2 (needs uv)
npm run build      # dist/
npm run preview    # serve dist/
```

`npm run dev` and `npm run build` first run `scripts/prepare.mjs`, which reads the theme repo next door: it encodes `../showcase/shots/*.png` to AVIF and WebP, and builds the inspector's index maps, all into `src/shots/` (generated, ignored). Screenshots only ever come from `showcase/shots/`, the privacy-checked set.

## Edit

- Links: `src/content.ts`. The inspector's colours, roles and Vesper tokens: `src/swatches.ts`.
- The inspector: each pixel of `mac-{clean,pattern}-group-index.png` holds the swatch it's painted with (antialiased text counts towards its ink), and `coverage.json` has each swatch's share of the window. Hovering a swatch dims every other pixel on a canvas over the shot.
- Colours, fonts and easing: `src/tokens.stylex.ts`. The page's chrome uses the theme's own values.
- StyleX drops `border`, `borderTop` and other border shorthands without a warning: write the longhands.
- Font: `scripts/allo.sh` takes Allo's variable font from the `allo-font` package, pins roundness at 30 (slightly rounded), keeps the weight and optical-size axes, and subsets it to Latin (155 kB, down from 738 kB).
- `public/og.png` is a screenshot of the macOS shot at 1600×840, saved at 1200×630.

## Deploy

```sh
npx wrangler login   # once
npm run deploy       # builds and deploys
```

`wrangler.jsonc` attaches the `vesper-tg` Worker to `vesper.taras.page` as a custom domain, so Cloudflare creates the DNS record in the `taras.page` zone on the first deploy. No Worker script runs: every request is a static-asset hit. `public/_headers` sets HSTS, the CSP and caching, and the same WebMCP origin-trial token as taras.page (issued for subdomains, expires 2027-03-30).
