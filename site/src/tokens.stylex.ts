import * as stylex from "@stylexjs/stylex"

// Vesper's own values. The page uses the theme's palette for its own chrome, so what you read here is
// what Telegram looks like once the theme is applied.
export const color = stylex.defineVars({
  page: "#080808",
  canvas: "#101010",
  bar: "#161616",
  input: "#1c1c1c",
  selection: "#232323",
  border: "#282828",
  raised: "#343434",
  text: "#ffffff",
  muted: "#a0a0a0",
  faint: "#7e7e7e",
  orange: "#ffc799",
  mint: "#99ffe4",
  outgoing: "#1b2421",
  outgoingBorder: "#2a3d38",
  outgoingMuted: "#8bb3a8",
  onAccent: "#101010",
})

export const font = stylex.defineVars({
  sans: '"Geist", "Geist Fallback", system-ui, sans-serif',
  mono: '"Geist Mono", "Geist Mono Fallback", ui-monospace, monospace',
})

export const ease = stylex.defineVars({
  out: "cubic-bezier(0.23, 1, 0.32, 1)",
  inOut: "cubic-bezier(0.77, 0, 0.175, 1)",
})
