# vesper.taras.page

The product page for Vesper for Telegram. Vite, TypeScript, SolidJS 2 and StyleX, built to static files and served by Cloudflare Workers static assets, like [taras.page](https://taras.page). ui-sdk provides the pickers, buttons and the copy toast, and exposes the page to browser agents over WebMCP.

## Run locally

```sh
npm install
npm run dev        # http://localhost:5173
npm test           # wiring, links, QR, copy and agent tests (jsdom)
npm run build      # dist/
npm run preview    # serve dist/
```

`npm run dev` and `npm run build` first run `scripts/prepare.mjs`, which reads the theme repo next door: it encodes `../showcase/shots/*.png` to AVIF and WebP in `src/shots/`, and copies the four theme files to `public/files/`. Both folders are generated and ignored. Screenshots only ever come from `showcase/shots/`, the privacy-checked set.

## Edit

- Copy, links and the palette table: `src/content.ts` (the palette mirrors the table in the main README).
- Colours, fonts and easing: `src/tokens.stylex.ts`. The page's chrome uses the theme's own values.
- StyleX drops `border`, `borderTop` and other border shorthands without a warning: write the longhands.
- `?platform=ios&variant=pattern` opens the page with that theme picked; the pickers keep the URL in sync.
- `public/og.png` is a screenshot of the hero at 1600×840, saved at 1200×630.

## Deploy

```sh
npx wrangler login   # once
npm run deploy       # builds and deploys
```

`wrangler.jsonc` attaches the `vesper-tg` Worker to `vesper.taras.page` as a custom domain, so Cloudflare creates the DNS record in the `taras.page` zone on the first deploy. No Worker script runs: every request is a static-asset hit. `public/_headers` sets HSTS, the CSP and caching, and the same WebMCP origin-trial token as taras.page (issued for subdomains, expires 2027-03-30).
