# vesper.taras.page

The product page for Vesper for Telegram. Vite, TypeScript, SolidJS 2 and StyleX, built to static files and served by Cloudflare Workers static assets, like [taras.page](https://taras.page). Set in [Allo](https://allo.joshpuckett.me) by Josh Puckett (OFL). The page opens on a poster of the two accent colours, then tells the rest as a Telegram conversation drawn in the theme. ui-sdk provides the chat's Clean/Pattern keys, the QR hover cards and the copy buttons, and exposes the page to browser agents over WebMCP. Icons come from [Hugeicons](https://hugeicons.com) (`@hugeicons/core-free-icons`, rendered by `src/Icon.tsx`, since `@hugeicons/solid-js` targets Solid 1).

## Run locally

```sh
npm install
npm run dev        # http://localhost:5173
npm test           # links, QR, Clean/Pattern keys, copy and agent tests (jsdom)
npm run font       # rebuilds the two Allo cuts in public/fonts/ (needs uv)
npm run build      # dist/
npm run preview    # serve dist/
```

`npm run dev` and `npm run build` first run `scripts/prepare.mjs`, which encodes `../showcase/shots/*.png` (the privacy-checked set, the only screenshots the page uses) to AVIF and WebP in `src/shots/` (generated, ignored).

## Edit

- Links: `src/content.ts`. The poster: `src/Poster.tsx`. The conversation, its palette lines and Vesper tokens: `src/Chat.tsx`.
- The poster's hex codes rest thin and sharp (wght 300, ROND 0) and swell heavy and round near the pointer through Allo's axes (`src/kinetic.ts`), with one wave across them on load; Reduce Motion turns both off.
- `global.css` keeps its base rules in `@layer base`, below StyleX's layers. Unlayered rules there would override every StyleX margin.
- Colours, fonts and easing: `src/tokens.stylex.ts`. The page's chrome uses the theme's own values.
- StyleX drops `border`, `borderTop` and other border shorthands without a warning, longhands beat shorthands like `padding`, and it tries to evaluate helpers called inside `stylex.attrs()`: keep those to plain `a && b` checks.
- Fonts: `scripts/allo.sh` cuts two files from the `allo-font` package: text with roundness pinned at 30 (159 kB), and the poster's `# 0-9 A-F` with all three axes (59 kB). Every number uses ss03 (open 4, straight-tailed 6 and 9) and cv01 (footed 1); times add tabular figures.
- `public/og.png` is a screenshot of the poster at 1600×840, saved at 1200×630.

## Deploy

```sh
npx wrangler login   # once
npm run deploy       # builds and deploys
```

`wrangler.jsonc` attaches the `vesper-tg` Worker to `vesper.taras.page` as a custom domain, so Cloudflare creates the DNS record in the `taras.page` zone on the first deploy. No Worker script runs: every request is a static-asset hit. `public/_headers` sets HSTS, the CSP and caching, and the same WebMCP origin-trial token as taras.page (issued for subdomains, expires 2027-03-30).
