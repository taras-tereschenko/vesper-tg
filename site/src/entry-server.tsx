import { generateHydrationScript, renderToString } from "@solidjs/web"
import { App } from "./App"

// Used only at build time by scripts/prerender.mjs, which writes the result into dist/index.html.
export function prerender() {
  return { html: renderToString(() => <App />), hydration: generateHydrationScript() }
}
