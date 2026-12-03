import { render as solidRender } from "@solidjs/web"
import type { JSX } from "@solidjs/web"
import { flush } from "solid-js"
import { afterEach } from "vitest"

let dispose: (() => void) | undefined

export function render(view: () => JSX.Element) {
  const root = document.body.appendChild(document.createElement("div"))
  dispose = solidRender(view, root)
  flush()
  return root
}

afterEach(() => {
  dispose?.()
  dispose = undefined
  document.body.innerHTML = ""
})
