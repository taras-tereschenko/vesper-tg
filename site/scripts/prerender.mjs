// Renders the page to HTML at build time and writes it into dist/index.html, so the first paint is the
// page itself and not an empty document waiting for the script, which then hydrates it in place.
// Run after `vite build`.
import { createHash } from "node:crypto"
import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { build } from "vite"

const out = "node_modules/.prerender"
await build({ logLevel: "warn", build: { ssr: "src/entry-server.tsx", outDir: out, emptyOutDir: true } })
const { prerender } = await import(`../${out}/entry-server.js?${Date.now()}`)
const { html, hydration } = prerender()

if (/<script/i.test(html)) throw new Error("The rendered page carries an inline script, which the CSP blocks")

// Solid's hydration bootstrap is an inline script; the CSP allows scripts from this origin only, so it's
// served as a file. It runs before the module, which is deferred.
const bootstrap = hydration.match(/<script[^>]*>([\s\S]*?)<\/script>/)?.[1]
if (!bootstrap) throw new Error("No hydration script in Solid's output")
const name = `assets/hydration-${createHash("sha256").update(bootstrap).digest("hex").slice(0, 8)}.js`
writeFileSync(`dist/${name}`, bootstrap)

const page = readFileSync("dist/index.html", "utf8")
if (!page.includes('<div id="root"></div>')) throw new Error("dist/index.html has no empty #root")
const missing = [...html.matchAll(/(?:src|srcset)="([^"]+)"/g)]
  .flatMap((m) => m[1].split(",").map((s) => s.trim().split(" ")[0]))
  .filter((url) => url.startsWith("/assets/") && !existsSync(`dist${url}`))
if (missing.length) throw new Error(`Missing assets: ${missing.join(", ")}`)

writeFileSync(
  "dist/index.html",
  page
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
    .replace('<script type="module"', `<script defer src="/${name}"></script>\n<script type="module"`),
)
console.log(`prerendered ${Math.round(html.length / 1024)} kB into dist/index.html`)
