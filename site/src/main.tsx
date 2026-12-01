import { render } from "@solidjs/web"
import { App } from "./App"
import "./global.css"

if (import.meta.env.DEV) import("virtual:stylex:runtime")

render(() => <App />, document.getElementById("root")!)

// Only browsers with WebMCP download the agent bridge.
if ("modelContext" in document) import("./agent").then(({ registerPageTools }) => registerPageTools())
