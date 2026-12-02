import { hydrate, render } from "@solidjs/web"
import { App } from "./App"
import "./global.css"

if (import.meta.env.DEV) import("virtual:stylex:runtime")

// The build prerenders the page into #root, and the script takes it over where it is. The dev server
// serves an empty #root, so there the page is rendered from scratch.
const root = document.getElementById("root")!
if (root.firstElementChild) hydrate(() => <App />, root)
else render(() => <App />, root)

// Only browsers with WebMCP download the agent bridge.
if ("modelContext" in document) import("./agent").then(({ registerPageTools }) => registerPageTools())
