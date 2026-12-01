import * as stylex from "@stylexjs/stylex"
import { For } from "solid-js"

// Renders a Hugeicons icon from @hugeicons/core-free-icons, whose icons are lists of [tag, attributes]
// with React-style attribute names. (@hugeicons/solid-js targets Solid 1.)
type IconData = readonly (readonly [string, Record<string, string | number>])[]

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)

export function Icon(props: { icon: IconData; size?: number; label?: string; style?: stylex.StyleXStyles }) {
  return (
    <svg
      {...stylex.attrs(props.style)}
      viewBox="0 0 24 24"
      width={props.size ?? 24}
      height={props.size ?? 24}
      fill="none"
      role={props.label ? "img" : undefined}
      aria-label={props.label}
      aria-hidden={props.label ? undefined : "true"}
    >
      <For each={props.icon}>
        {([tag, attrs]) => {
          const el = document.createElementNS("http://www.w3.org/2000/svg", tag)
          for (const [k, v] of Object.entries(attrs)) if (k !== "key") el.setAttribute(kebab(k), String(v))
          return el
        }}
      </For>
    </svg>
  )
}
