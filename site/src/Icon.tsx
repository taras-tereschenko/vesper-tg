import * as stylex from "@stylexjs/stylex"

// Renders a Hugeicons icon from @hugeicons/core-free-icons, whose icons are lists of [tag, attributes]
// with React-style attribute names. (@hugeicons/solid-js targets Solid 1.) The markup is built as a string,
// so the icon renders the same on the server, where the page is prerendered, as in the browser.
type IconData = readonly (readonly [string, Record<string, string | number>])[]

const kebab = (name: string) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")

const markup = (icon: IconData) =>
  icon
    .map(([tag, attrs]) => {
      const list = Object.entries(attrs)
        .filter(([k]) => k !== "key")
        .map(([k, v]) => `${kebab(k)}="${escape(String(v))}"`)
        .join(" ")
      return `<${tag} ${list}/>`
    })
    .join("")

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
      innerHTML={markup(props.icon)}
    />
  )
}
